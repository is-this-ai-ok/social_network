#!/usr/bin/env node
// Render a Games Under Five deck (src/template/, copied into videos/<appid>-<slug>/) to a 1080×1920
// H.264 .mp4: intro → gameplay → info card + reaction → outro, on the page's own timeline (GAME.v2).
//
// Usage: node src/render_video_v2.js videos/<appid>-<slug> [out.mp4]      (or the page itself)
//        (default out: <that folder>/<appid>.mp4). Given a folder it renders index_v2.html if there is
//        one (the first videos in this layout, whose index.html is an unused old-format deck), else index.html.
//
// Video: same as render_video.js — headless Chrome, every CSS animation paused and stepped to the
// frame time, the trailer <video> seeked per frame, each scene/step revealed at its data-cue.
// Audio, mixed by ffmpeg:
//   - the trailer's own audio under the clip, full volume, ducking to v2.duck over .3s as the info opens
//     (with a dev intro, GAME.v2.dev: at dev.duck until dev.end, ramping up to full over .3s)
//   - the reaction voiceover (voiceover.m4a, from prep_voice.py) delayed to v2.voice
//   - the dev intro's voiceover (devintro.m4a) delayed to dev.voice, when there is one
//   - all of the trailer's audio scaled by v2.gain (default 1), the page's own trailer volume setting
//   - v2.insert (a clip over the trailer band): its frames seeked per frame like the trailer, its audio
//     delayed to insert.at, and the trailer silent while it's up
// A deck whose index.html has no #info step (500 FINGER FILLET) has no info card or reaction: no
// voiceover.m4a needed, and the trailer never ducks after the dev intro.
//   - the page's SFX + intro line bounced offline (window.renderSfx)
// The length is v2.end.

const { spawn, execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { fileURLToPath, pathToFileURL } = require("node:url");

const REPO = path.resolve(__dirname, "..");
const { launchChrome, connectToPage, WIDTH, HEIGHT } = require("./render.js");
const FPS = 30;
const RATE = 48000;
const DUCK_S = 0.3;  // the page ramps the trailer down over this long (the page's own ramp)
const LIMIT = "alimiter=limit=0.89:level=0";  // -1 dBFS ceiling: voice + SFX + trailer can sum past full scale

const probe = (file, entry) => execFileSync("ffprobe", ["-v", "error", ...entry, "-of", "csv=p=0", file]).toString().trim();

// Injected after load (as in render_video.js): the renderer owns the clock, <audio>/<video>.play() is
// a no-op, and __frame pauses every animation at (t − the time it first appeared).
const HOOKS = `
  (() => {
    document.head.insertAdjacentHTML("beforeend", "<style>html, body { cursor: none !important; }</style>");
    HTMLMediaElement.prototype.play = function () { return Promise.resolve(); };
    const video = document.getElementById("video");
    video.muted = true;
    const insert = document.getElementById("insert");
    if (insert) insert.muted = true;
    const born = new Map();
    const stale = (a) => a.animationName && !getComputedStyle(a.effect.target).animationName.split(", ").includes(a.animationName);
    window.__stamp = (t) => { for (const a of document.getAnimations()) if (!born.has(a)) born.set(a, t); };
    window.__frame = async (t, videoT, insertT = null) => {
      if (insert && insertT !== null) {
        if (Math.abs(insert.currentTime - insertT) > 1e-4) insert.currentTime = insertT;
        if (insert.seeking) await new Promise((r) => insert.addEventListener("seeked", r, { once: true }));
      }
      for (const a of document.getAnimations()) {
        if (stale(a)) { a.cancel(); continue; }
        if (!born.has(a)) born.set(a, t);
        a.pause();
        a.currentTime = Math.max(0, (t - born.get(a)) * 1000);
      }
      if (videoT !== null) {
        if (Math.abs(video.currentTime - videoT) > 1e-4) video.currentTime = videoT;
        if (video.seeking) await new Promise((r) => video.addEventListener("seeked", r, { once: true }));
      }
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    };
  })();
`;

function wav(pcmBase64, file) {
  const pcm = Buffer.from(pcmBase64, "base64");
  const h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + pcm.length, 4); h.write("WAVEfmt ", 8);
  h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(RATE, 24);
  h.writeUInt32LE(RATE * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34);
  h.write("data", 36); h.writeUInt32LE(pcm.length, 40);
  fs.writeFileSync(file, Buffer.concat([h, pcm]));
}

async function main() {
  const [pageArg, outArg] = process.argv.slice(2);
  if (!pageArg) {
    console.error("usage: node src/render_video_v2.js videos/<appid>-<slug> [out.mp4]");
    process.exit(2);
  }
  let pagePath = path.resolve(pageArg);
  if (fs.statSync(pagePath).isDirectory()) {
    const v2 = path.join(pagePath, "index_v2.html");
    pagePath = fs.existsSync(v2) ? v2 : path.join(pagePath, "index.html");
  }

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "render-v2-"));
  const { proc: chrome, browserWs } = await launchChrome(path.join(tmp, "chrome"));
  const errors = [];
  try {
    const page = await connectToPage(browserWs);
    await page.send("Page.enable");
    await page.send("Runtime.enable");
    page.ws.addEventListener("message", (m) => {
      const d = JSON.parse(m.data);
      if (d.method === "Runtime.exceptionThrown") errors.push(d.params.exceptionDetails.exception?.description ?? d.params.exceptionDetails.text);
    });
    await page.send("Emulation.setDeviceMetricsOverride", { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false });
    const loaded = page.once("Page.loadEventFired");
    await page.send("Page.navigate", { url: pathToFileURL(pagePath).href });
    await loaded;
    if (errors.length) throw new Error(`page error: ${errors.join("; ")}`);
    await page.evaluate("Promise.all([document.fonts.ready, window.deckReady]).then(() => true)");

    const info = await page.evaluate(`(() => {
      const els = [...document.querySelectorAll("#stage > .scene, #stage > .scene .step")];
      const clip = document.querySelector("#stage > .scene.clip");
      return {
        game: window.GAME, v2: window.GAME.v2, cfg: deck.cfg,
        cues: els.map((el) => ({ t: +el.dataset.cue, scene: el.classList.contains("scene"), clip: el === clip })),
        at: [...clip.querySelectorAll("[data-at]")].map((el) => [+el.dataset.at, el.dataset.until === undefined ? null : +el.dataset.until]),
        video: document.getElementById("video").src,
        voice: new URL("voiceover.m4a", location.href).href,
        devVoice: new URL("devintro.m4a", location.href).href,
        hasInfo: !!document.getElementById("info"),
        insertSrc: window.GAME.v2.insert ? new URL(window.GAME.v2.insert.src, location.href).href : null,
      };
    })()`);

    // Sanity: the v2 timeline filled in and in order, assets present, the clip fits in the trailer.
    const { v2 } = info;
    for (const k of ["name", "storeLines", "rating", "playtime", "clipStart"]) {
      if (/"TODO"|^null$/.test(JSON.stringify(info.game[k] ?? null))) throw new Error(`game.js still has TODO / null in GAME.${k} — fill it in first`);
    }
    const { hasInfo } = info;
    for (const k of ["trailer", "outro", "end", ...(hasInfo ? ["info", "voice", "duck"] : [])]) if (!Number.isFinite(v2[k])) throw new Error(`GAME.v2.${k} is not a number`);
    const dev = v2.dev;
    if (dev) for (const k of ["voice", "end", "duck"]) if (!Number.isFinite(dev[k])) throw new Error(`GAME.v2.dev.${k} is not a number`);
    info.cues.forEach((c, i) => {
      if (!Number.isFinite(c.t)) throw new Error(`cue ${i} is not a number`);
      if (i && c.t < info.cues[i - 1].t) throw new Error(`cues out of order at #${i} (${c.t}s < ${info.cues[i - 1].t}s)`);
    });
    const voicePath = fileURLToPath(info.voice), videoPath = fileURLToPath(info.video);
    const devVoicePath = dev && fileURLToPath(info.devVoice);
    for (const f of [hasInfo && voicePath, videoPath, devVoicePath].filter(Boolean)) if (!fs.existsSync(f)) throw new Error(`missing ${path.relative(REPO, f)}`);
    const { clipStart, clipEnd } = info.cfg;
    if (clipEnd > +probe(videoPath, ["-show_entries", "format=duration"])) throw new Error(`clip ends at ${clipEnd}s, past the end of the trailer`);
    const voiceEnd = hasInfo ? v2.voice + +probe(voicePath, ["-show_entries", "format=duration"]) : 0;
    if (voiceEnd > v2.outro + 0.05) console.warn(`warning: the reaction runs to ${voiceEnd.toFixed(2)}s, past the outro cut at ${v2.outro}s`);
    if (dev) {
      const devEnd = dev.voice + +probe(devVoicePath, ["-show_entries", "format=duration"]);
      if (devEnd > dev.end + 0.05) console.warn(`warning: the dev intro runs to ${devEnd.toFixed(2)}s, past the unblur at ${dev.end}s`);
    }
    const trailerHasAudio = probe(videoPath, ["-select_streams", "a", "-show_entries", "stream=index"]) !== "";

    const duration = v2.end;
    const frames = Math.round(duration * FPS);
    const outPath = path.resolve(outArg ?? path.join(path.dirname(pagePath), `${info.game.id}.mp4`));
    fs.mkdirSync(path.dirname(outPath), { recursive: true });

    // Timeline: show(0), then one advance() per later cue; captions toggle on their data-at.
    const clipCue = info.cues.find((c) => c.clip).t;
    const nextScene = info.cues.find((c) => c.scene && c.t > clipCue)?.t ?? Infinity;
    const events = info.cues.map((c, i) => ({ t: c.t, js: i ? "deck.advance()" : "deck.show(0)" }));
    info.at.forEach(([on, off], i) => {
      const el = `document.querySelectorAll("#stage > .scene.clip [data-at]")[${i}].classList`;
      events.push({ t: clipCue + on, js: `${el}.add("on")` });
      if (off !== null) events.push({ t: clipCue + off, js: `${el}.remove("on")` });
    });
    events.sort((a, b) => a.t - b.t);

    console.log(`SFX: bouncing ${duration.toFixed(2)}s offline`);
    const sfxPath = path.join(tmp, "sfx.wav");
    wav(await page.evaluate(`renderSfx(${duration}, ${RATE})`), sfxPath);
    await page.evaluate(HOOKS);

    // Trailer audio: the clip's own audio from clipStart, full volume until the info card opens
    // (clip-relative), then a linear ramp to v2.duck — the same envelope the page plays live.
    const duckAt = v2.info - v2.trailer;
    let env = hasInfo ? `if(lt(t,${duckAt}),1,if(lt(t,${duckAt + DUCK_S}),1+(${v2.duck}-1)*(t-${duckAt})/${DUCK_S},${v2.duck}))` : "1";
    const ins = v2.insert, insertPath = ins && fileURLToPath(info.insertSrc);
    if (ins && !fs.existsSync(insertPath)) throw new Error(`missing ${path.relative(REPO, insertPath)}`);
    if (dev) {  // under the dev intro: dev.duck, ramping back up to full as the blur clears
      const upAt = dev.end - v2.trailer;
      env = `if(lt(t,${upAt}),${dev.duck},if(lt(t,${upAt + DUCK_S}),${dev.duck}+(1-${dev.duck})*(t-${upAt})/${DUCK_S},${env}))`;
    }
    if (ins) {  // the trailer is silent while the insert is up (outermost, so no ramp overrides it)
      const a = ins.at - v2.trailer, c = ins.until - v2.trailer;
      env = `if(between(t,${a},${c}),0,${env})`;
    }
    console.log(`rendering ${frames} frames (${duration.toFixed(2)}s @ ${FPS}fps) → ${path.relative(REPO, outPath)}`);
    const ms = (s) => Math.round(s * 1000);
    const devIn = hasInfo ? 3 : 2, insIn = devIn + (dev ? 1 : 0), trIn = insIn + (ins ? 1 : 0);  // ffmpeg inputs: frames, sfx, [voice], [dev voice], [insert], [trailer]
    const ffmpeg = spawn("ffmpeg", [
      "-hide_banner", "-loglevel", "error", "-y",
      "-f", "image2pipe", "-framerate", String(FPS), "-i", "-",
      "-i", sfxPath,
      ...(hasInfo ? ["-i", voicePath] : []),
      ...(dev ? ["-i", devVoicePath] : []),
      ...(ins ? ["-i", insertPath] : []),
      ...(trailerHasAudio ? ["-ss", String(clipStart), "-t", String(clipEnd - clipStart), "-i", videoPath] : []),
      "-filter_complex",
      "[0:v]scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1[v];" +
      "[1:a]aformat=sample_rates=48000:channel_layouts=stereo[sfx];" +
      (hasInfo ? `[2:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=${ms(v2.voice)}:all=1[vo];` : "") +
      (dev ? `[${devIn}:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=${ms(dev.voice)}:all=1[dv];` : "") +
      (ins ? `[${insIn}:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:${ins.until - ins.at},adelay=${ms(ins.at)}:all=1[ins];` : "") +
      (trailerHasAudio
        ? `[${trIn}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume='${v2.gain ?? 1}*(${env})':eval=frame,adelay=${ms(clipCue)}:all=1[tr];` : "") +
      (() => {
        const inputs = ["[sfx]", ...(hasInfo ? ["[vo]"] : []), ...(dev ? ["[dv]"] : []), ...(ins ? ["[ins]"] : []), ...(trailerHasAudio ? ["[tr]"] : [])];
        return `${inputs.join("")}amix=inputs=${inputs.length}:duration=longest:normalize=0,${LIMIT},apad,atrim=0:${duration}[a]`;
      })(),
      "-map", "[v]", "-map", "[a]", "-map_chapters", "-1",
      "-c:v", "libx264", "-preset", "slow", "-crf", "14", "-tune", "animation", "-profile:v", "high",
      "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
      "-c:a", "aac", "-b:a", "320k", "-movflags", "+faststart",
      outPath,
    ], { stdio: ["pipe", "inherit", "inherit"] });
    const done = new Promise((res, rej) => ffmpeg.on("exit", (c) => (c === 0 ? res() : rej(new Error(`ffmpeg exited ${c}`)))));

    let e = 0;
    for (let f = 0; f < frames; f++) {
      const t = f / FPS;
      const js = [];
      for (; e < events.length && events[e].t <= t; e++) js.push(`${events[e].js}; __stamp(${events[e].t});`);
      const videoT = t >= clipCue && t < nextScene ? Math.min(clipStart + t - clipCue, clipEnd) : null;
      const insertT = ins && t >= ins.at && t < ins.until ? t - ins.at : null;
      await page.evaluate(`(async () => { ${js.join(" ")} await __frame(${t}, ${videoT}, ${insertT}); return true; })()`);
      const { data } = await page.send("Page.captureScreenshot", { format: "png" });
      if (!ffmpeg.stdin.write(Buffer.from(data, "base64"))) await new Promise((r) => ffmpeg.stdin.once("drain", r));
      if (f % FPS === 0) process.stdout.write(`\r  frame ${f}/${frames}`);
    }
    process.stdout.write(`\r  frame ${frames}/${frames}\n`);
    ffmpeg.stdin.end();
    page.ws.close();
    await done;
    if (errors.length) console.log(`PAGE ERRORS:\n  ${errors.join("\n  ")}`);
    console.log(`done: ${outPath}`);
  } finally {
    const exited = new Promise((r) => chrome.once("exit", r));
    chrome.kill();
    await exited;
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
