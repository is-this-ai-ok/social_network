#!/usr/bin/env python3
"""Prepare a Voice Memos recording as a Format 1 deck's voiceover.

Usage: python3 src/prep_voice.py <appid> <memo.m4a> [--name voiceover] [--length SECONDS] [--threshold -45] [--pause-threshold -40]

--name devintro writes devintro_raw.m4a / devintro.m4a / devintro.json instead: the optional developer
intro's recording (GAME.v2.dev), prepared the same way.

Into the video's folder (videos/<appid>-<slug>/, created if needed -- see videos.py):
  voiceover_raw.m4a   untouched copy (Voice Memos' share/temp files vanish quickly); a recording
                      already in the folder (e.g. voiceover.wav) is used in place instead
  voiceover.m4a       trimmed to speech (+0.1s each side), loudness-normalized to -16 LUFS (phone
                      recordings come in quiet, and the trailer's own audio plays under the
                      voice), 50ms/100ms fades; --length speeds the speech up (pitch kept) to
                      that many seconds -- the render runs voiceover + 0.5s
  voiceover.json      trim window, the transcript's words, and the pauses -- all in seconds on the
                      TRIMMED timeline, i.e. the deck's data-cue clock

Voice Memos embeds its on-device transcript in the file (a `tsrp` atom holding JSON: words in
attributedString.runs, per-word [start, end] in attributeTable). Those words are often misheard
and their times drift ~0.3s, so treat them as a rough map and use the pauses (ffmpeg
silencedetect, which is exact) to land scene cuts. Other recordings (WAVs) have no transcript.
"""
import argparse
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

from videos import REPO_ROOT, video_dir

PAD = 0.1          # kept before the first / after the last sound
JOIN = 0.3         # sounds closer than this are one phrase (so a quiet last syllable isn't a "blip")
MIN_SOUND = 0.2    # phrases with less actual sound (clicks, breaths, room noise) don't count as speech
MIN_PAUSE = 0.25   # gaps worth listing as cut points
LOUDNESS = "I=-16:TP=-2:LRA=11"  # EBU R128 loudnorm target: spoken word for phone playback


def transcript(raw):
    i = raw.find(b"tsrp{")
    if i < 0:
        return []
    doc, _ = json.JSONDecoder().raw_decode(raw[i + 4:].decode("utf-8", "replace"))
    runs, table = doc["attributedString"]["runs"], doc["attributedString"]["attributeTable"]
    return [(runs[k].strip(), *table[runs[k + 1]]["timeRange"]) for k in range(0, len(runs), 2)]


def silences(path, threshold, min_len):
    err = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(path), "-af", f"silencedetect=noise={threshold}dB:d={min_len}",
                          "-f", "null", "-"], capture_output=True, text=True).stderr
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
                               capture_output=True, text=True, check=True).stdout)
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", err)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)]
    return list(zip(starts, ends + [dur] * (len(starts) - len(ends)))), dur  # a trailing silence may not close


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("appid", type=int)
    ap.add_argument("memo", type=Path)
    ap.add_argument("--threshold", type=float, default=-45, help="silence level for finding speech start/end (dB, default -45)")
    ap.add_argument("--pause-threshold", type=float, default=-40, help="silence level for listing pauses (dB, default -40;"
                    " looser, so trailing-off words still count as a pause)")
    ap.add_argument("--name", default="voiceover", help="output name: voiceover (the reaction, default) or devintro")
    ap.add_argument("--length", type=float, help="speed the trimmed speech up/down (pitch kept) to this many seconds")
    a = ap.parse_args()

    out = video_dir(a.appid)
    raw_path, out_path = out / f"{a.name}_raw.m4a", out / f"{a.name}.m4a"
    if a.memo.resolve().parent == out.resolve():
        raw_path = a.memo  # already kept in the video's folder
    elif a.memo.resolve() != raw_path.resolve():
        shutil.copyfile(a.memo, raw_path)

    quiet, dur = silences(raw_path, a.threshold, 0.1)
    # sound = the gaps between silences, joined into phrases; drop blips; speech = first → last phrase
    edges = [0.0] + [x for s in quiet for x in s] + [dur]
    phrases = []  # [start, end, seconds of actual sound]
    for s, e in zip(edges[::2], edges[1::2]):
        if e <= s:
            continue
        if phrases and s - phrases[-1][1] < JOIN:
            phrases[-1][1:] = [e, phrases[-1][2] + e - s]
        else:
            phrases.append([s, e, e - s])
    sound = [(s, e) for s, e, n in phrases if n >= MIN_SOUND]
    if not sound:
        sys.exit("no speech found -- try a lower --threshold")
    start, end = max(0.0, sound[0][0] - PAD), min(dur, sound[-1][1] + PAD)
    tempo = (end - start) / a.length if a.length else 1.0
    length = (end - start) / tempo

    trim = f"atrim={start:.3f}:{end:.3f},asetpts=PTS-STARTPTS"
    # two-pass loudnorm: measure the trimmed speech, then apply one linear gain (no pumping)
    err = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(raw_path), "-af", f"{trim},loudnorm={LOUDNESS}:print_format=json",
                          "-f", "null", "-"], capture_output=True, text=True).stderr
    m = json.loads(err[err.rindex("{"):err.rindex("}") + 1])
    norm = (f"loudnorm={LOUDNESS}:linear=true:measured_I={m['input_i']}:measured_TP={m['input_tp']}"
            f":measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}")
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(raw_path), "-af",
                    f"{trim},{norm},atempo={tempo:.5f},aresample=48000,afade=t=in:d=0.05,afade=t=out:st={length - 0.1:.3f}:d=0.1",
                    "-c:a", "aac", "-b:a", "96k", "-map_chapters", "-1", str(out_path)], check=True)

    shift = lambda t: round(max(0.0, min(length, (t - start) / tempo)), 2)
    words = [{"word": w, "start": shift(s), "end": shift(e)} for w, s, e in transcript(raw_path.read_bytes())]
    pauses = [{"start": shift(s), "end": shift(e)} for s, e in silences(raw_path, a.pause_threshold, MIN_PAUSE)[0]
              if start < s and e < end]
    (out / f"{a.name}.json").write_text(json.dumps(
        {"source": str(a.memo), "trim": [round(start, 3), round(end, 3)], "tempo": round(tempo, 5), "duration": round(length, 3),
         "words": words, "pauses": pauses}, indent=2))

    print(f"trimmed {start:.2f}s-{end:.2f}s of {dur:.2f}s, x{tempo:.3f} -> {out_path.relative_to(REPO_ROOT)} ({length:.2f}s),"
          f" {float(m['input_i']):.1f} -> -16 LUFS")
    print("\npauses (trimmed timeline, exact):")
    for p in pauses:
        print(f"  {p['start']:6.2f} - {p['end']:6.2f}")
    print("\nwords (trimmed timeline, Voice Memos transcript -- rough):")
    line, t0 = [], None
    for w in words:
        t0 = w["start"] if t0 is None else t0
        line.append(w["word"])
        if w["word"].endswith((".", "?", "!")):
            print(f"  {t0:6.2f}  {' '.join(line)}")
            line, t0 = [], None
    if line:
        print(f"  {t0:6.2f}  {' '.join(line)}")
    if not words:
        print("  (no embedded transcript)")


if __name__ == "__main__":
    main()
