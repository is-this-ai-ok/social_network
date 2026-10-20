#!/usr/bin/env node
// Render a Format 1 video's deck (videos/<appid>-<slug>/) to a 1080×1920 H.264 .mp4 synced to its
// voiceover: every scene/step is revealed at its data-cue, same as auto mode (p) in the browser.
//
// Usage: node src/render_video.js videos/<appid>-<slug> [out.mp4]      (default out: <that folder>/<appid>.mp4)
//
// Video: headless Chrome with every CSS animation paused and stepped to the exact frame time (each
// animation's clock starts at the cue that created it), and the trailer <video> seeked per frame.
// Audio: the page's synthesized SFX bounced offline (window.renderSfx), the voiceover, and the
// trailer's own audio under its scene at the deck's volume — mixed by ffmpeg.
// Output: one H.264/AAC MP4 that uploads as-is to YouTube and TikTok. Low CRF + tune=animation keep the
// 1-bit dither crisp (a bitrate-starved encode smears it before the platforms re-encode it again).
//
// Chrome + DevTools plumbing is shared with render.js (the older slide-deck renderer).

const { spawn, execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { fileURLToPath, pathToFileURL } = require("node:url");

const REPO = path.resolve(__dirname, "..");
const { launchChrome, connectToPage, WIDTH, HEIGHT } = require("./render.js");
const FPS = 30;
const TAIL = 0.5;  // seconds held on the last frame after the voiceover ends
const RATE = 48000;
const LIMIT = "alimiter=limit=0.89:level=0";  // -1 dBFS ceiling: voice + SFX + trailer can sum past full scale

const probe = (file, entry) => execFileSync("ffprobe", ["-v", "error", ...entry, "-of", "csv=p=0", file]).toString().trim();

// Injected after load. The renderer owns the clock: <video>.play() is a no-op, and __frame pauses
// every animation at (t − the time it first appeared). __stamp dates animations a cue just created.
// A CSS animation paused through the API outlives its rule in Chrome (e.g. the store page's s2
// turn-on after the s4 rule replaces it), so ones the element's animation-name no longer lists are
// cancelled — the same thing the live page does on its own.
const HOOKS = `
  (() => {
    document.head.insertAdjacentHTML("beforeend", "<style>html, body { cursor: none !important; }</style>");
    HTMLMediaElement.prototype.play = function () { return Promise.resolve(); };
    const video = document.getElementById("video");
    video.muted = true;
    const born = new Map();
    const stale = (a) => a.animationName && !getComputedStyle(a.effect.target).animationName.split(", ").includes(a.animationName);
    window.__stamp = (t) => { for (const a of document.getAnimations()) if (!born.has(a)) born.set(a, t); };
    window.__frame = async (t, videoT) => {
      for (const a of document.getAnimations()) {
        if (stale(a)) { a.cancel(); continue; }
        if (!born.has(a)) born.set(a, t);
        a.pause();
        a.currentTime = Math.max(0, (t - born.get(a)) * 1000);
      }
      if (videoT !== null) {
        if (Math.abs(video.currentTime - videoT) > 1e-4) video.currentTime = videoT;
        if (video.seeking) await new Promise((r) => video.addEventListener("seeked", r, { once: true }));  // incl. show()'s own seek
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
  const [deckArg, outArg] = process.argv.slice(2);
  if (!deckArg) {
    console.error("usage: node src/render_video.js videos/<appid>-<slug> [out.mp4]");
    process.exit(2);
  }
  let pagePath = path.resolve(deckArg);
  if (fs.statSync(pagePath).isDirectory()) pagePath = path.join(pagePath, "index.html");

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "render-mov-"));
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
        game: window.GAME, cfg: deck.cfg,
        cues: els.map((el) => ({ t: +el.dataset.cue, scene: el.classList.contains("scene"), clip: el === clip })),
        at: [...clip.querySelectorAll("[data-at]")].map((el) => [+el.dataset.at, el.dataset.until === undefined ? null : +el.dataset.until]),
        video: document.getElementById("video").src,
        voice: new URL(deck.cfg.voice, location.href).href,
      };
    })()`);

    // Sanity: game.js filled in, cues in order, assets present, the clip fits in the trailer.
    const todo = JSON.stringify(info.game).match(/"TODO"|null/);
    if (todo) throw new Error(`game.js still has ${todo[0]} fields — fill them in first`);
    info.cues.forEach((c, i) => {
      if (!Number.isFinite(c.t)) throw new Error(`cue ${i} is not a number`);
      if (i && c.t < info.cues[i - 1].t) throw new Error(`cues out of order at #${i} (${c.t}s < ${info.cues[i - 1].t}s)`);
    });
    const voicePath = fileURLToPath(info.voice), videoPath = fileURLToPath(info.video);
    for (const f of [voicePath, videoPath]) if (!fs.existsSync(f)) throw new Error(`missing ${path.relative(REPO, f)}`);
    const { clipStart, clipEnd, volume } = info.cfg;
    if (clipEnd > +probe(videoPath, ["-show_entries", "format=duration"])) throw new Error(`clip ends at ${clipEnd}s, past the end of the trailer`);
    const trailerHasAudio = probe(videoPath, ["-select_streams", "a", "-show_entries", "stream=index"]) !== "";

    const duration = +probe(voicePath, ["-show_entries", "format=duration"]) + TAIL;
    const frames = Math.round(duration * FPS);
    const outPath = path.resolve(outArg ?? path.join(path.dirname(pagePath), `${info.game.id}.mp4`));
    fs.mkdirSync(path.dirname(outPath), { recursive: true });

    // Timeline: show(0), then one advance() per later cue; trailer captions toggle on their data-at.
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

    console.log(`rendering ${frames} frames (${duration.toFixed(2)}s @ ${FPS}fps) → ${path.relative(REPO, outPath)}`);
    const clipDelay = Math.round(clipCue * 1000);
    const ffmpeg = spawn("ffmpeg", [
      "-hide_banner", "-loglevel", "error", "-y",
      "-f", "image2pipe", "-framerate", String(FPS), "-i", "-",
      "-i", sfxPath,
      "-i", voicePath,
      ...(trailerHasAudio ? ["-ss", String(clipStart), "-t", String(clipEnd - clipStart), "-i", videoPath] : []),
      "-filter_complex",
      "[0:v]scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1[v];" +
      "[1:a]aformat=sample_rates=48000:channel_layouts=stereo[sfx];" +
      "[2:a]aformat=sample_rates=48000:channel_layouts=stereo[vo];" +
      (trailerHasAudio
        ? `[3:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=${volume},adelay=${clipDelay}:all=1[tr];` +
          `[sfx][vo][tr]amix=inputs=3:duration=longest:normalize=0,${LIMIT},apad,atrim=0:${duration}[a]`
        : `[sfx][vo]amix=inputs=2:duration=longest:normalize=0,${LIMIT},apad,atrim=0:${duration}[a]`),
      "-map", "[v]", "-map", "[a]", "-map_chapters", "-1",  // the voiceover may carry a chapter longer than the video (e.g. "Tempo: 120.0" from a WAV export)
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
      await page.evaluate(`(async () => { ${js.join(" ")} await __frame(${t}, ${videoT}); return true; })()`);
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
