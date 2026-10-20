#!/usr/bin/env node
// Render a slide-deck HTML page (the first Format 1 deck style, e.g.
// videos/4241920-*/prototypes/slide_deck.html) to a ProRes .mov, frame by frame. Current decks
// render with render_video.js, which reuses this file's Chrome/DevTools helpers.
//
// Usage: node src/render.js <page.html> [out.mov]      (default out: next to the page, <page name>.mov)
//
// The page must define globals: show(i), slides, RENDER_TIMELINE (seconds per non-video slide),
// CLIP_START, CLIP_END, VOLUME, and a <video id="video"> as the final slide.
// Non-video slides are screenshotted in headless Chrome with every CSS/SMIL animation paused and
// stepped to the exact frame time; the trailer clip is cut straight from its source file by ffmpeg
// (full quality + audio), letterboxed to match the page.
//
// No npm dependencies: talks to Chrome over the DevTools protocol using Node's built-in WebSocket.

const { spawn } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { fileURLToPath, pathToFileURL } = require("node:url");

const WIDTH = 1080;
const HEIGHT = 1920;
const FPS = 30;
// Chrome: $CHROME if set, else puppeteer's headless shell if it's still cached, else the installed Google
// Chrome run with --headless (same engine; the shell is just a smaller build of it).
const HEADLESS_SHELL = path.join(
  os.homedir(),
  ".cache/puppeteer/chrome-headless-shell/mac_arm-131.0.6778.204/chrome-headless-shell-mac-arm64/chrome-headless-shell",
);
const CHROME = process.env.CHROME
  || (fs.existsSync(HEADLESS_SHELL) ? HEADLESS_SHELL : "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome");

function launchChrome(userDataDir) {
  const proc = spawn(CHROME, [
    ...(CHROME === HEADLESS_SHELL ? [] : ["--headless", "--no-first-run", "--no-default-browser-check"]),
    "--remote-debugging-port=0",
    `--user-data-dir=${userDataDir}`,
    "--hide-scrollbars",
    "--mute-audio",
    "--allow-file-access-from-files",
    "--font-render-hinting=none",
    "--autoplay-policy=no-user-gesture-required",
    "about:blank",
  ], { stdio: ["ignore", "ignore", "pipe"] });

  return new Promise((resolve, reject) => {
    let log = "";
    proc.stderr.on("data", (d) => {
      log += d;
      const m = log.match(/DevTools listening on (ws:\/\/\S+)/);
      if (m) resolve({ proc, browserWs: m[1] });
    });
    proc.on("exit", (code) => reject(new Error(`chrome exited (${code}) before DevTools was ready:\n${log}`)));
  });
}

async function connectToPage(browserWs) {
  const port = new URL(browserWs).port;
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const page = targets.find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

  let nextId = 1;
  const pending = new Map();
  const listeners = new Map();
  ws.onmessage = (msg) => {
    const data = JSON.parse(msg.data);
    if (data.id && pending.has(data.id)) {
      const { resolve, reject } = pending.get(data.id);
      pending.delete(data.id);
      data.error ? reject(new Error(JSON.stringify(data.error))) : resolve(data.result);
    } else if (data.method && listeners.has(data.method)) {
      listeners.get(data.method)(data.params);
      listeners.delete(data.method);
    }
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = nextId++;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
  const once = (method) => new Promise((resolve) => listeners.set(method, resolve));
  const evaluate = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(`page error: ${r.exceptionDetails.exception?.description ?? r.exceptionDetails.text}`);
    return r.result.value;
  };
  return { ws, send, once, evaluate };
}

// Injected once after load. Freezes all animation and exposes seek(slideIndex, localT, globalT).
// Slide animations (entrances, shakes) are seeked to time-since-slide-shown; the looping film
// overlays (.fx grain/flicker) and the SVG "line boil" filter are seeked to global time so they
// keep running continuously across slide cuts.
const RENDER_HOOKS = `
  (() => {
    const style = document.createElement("style");
    style.textContent = ".hint { display: none !important; } html, body { cursor: none !important; }";
    document.head.appendChild(style);
    const svg = document.querySelector("svg");
    svg?.pauseAnimations();
    let current = -1;
    window.__seek = async (i, localT, globalT) => {
      if (i !== current) { show(i); current = i; }
      svg?.setCurrentTime(globalT);
      for (const a of document.getAnimations()) {
        a.pause();
        const loops = a.effect?.target?.classList?.contains("fx");
        a.currentTime = (loops ? globalT : localT) * 1000;
      }
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    };
  })();
`;

function run(cmd, args, opts = {}) {
  const proc = spawn(cmd, args, { stdio: ["pipe", "inherit", "inherit"], ...opts });
  const done = new Promise((res, rej) => proc.on("exit", (c) => (c === 0 ? res() : rej(new Error(`${cmd} exited ${c}`)))));
  return { proc, done };
}

async function main() {
  const [pageArg, outArg] = process.argv.slice(2);
  if (!pageArg) {
    console.error("usage: node src/render.js <page.html> [out.mov]");
    process.exit(2);
  }
  const pagePath = path.resolve(pageArg);
  const id = path.basename(pagePath, ".html");
  const outPath = path.resolve(outArg ?? path.join(path.dirname(pagePath), `${id}.mov`));
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "render-chrome-"));
  const { proc: chrome, browserWs } = await launchChrome(userDataDir);
  try {
    const page = await connectToPage(browserWs);
    await page.send("Page.enable");
    await page.send("Emulation.setDeviceMetricsOverride", { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false });
    const loaded = page.once("Page.loadEventFired");
    await page.send("Page.navigate", { url: pathToFileURL(pagePath).href });
    await loaded;
    await page.evaluate("document.fonts.ready.then(() => true)");

    const cfg = await page.evaluate(`({
      timeline: RENDER_TIMELINE, slideCount: slides.length,
      clipStart: CLIP_START, clipEnd: CLIP_END, volume: VOLUME,
      videoSrc: document.getElementById("video").currentSrc || document.getElementById("video").src,
    })`);
    if (cfg.timeline.length !== cfg.slideCount - 1) {
      throw new Error(`RENDER_TIMELINE has ${cfg.timeline.length} entries; expected ${cfg.slideCount - 1} (one per non-video slide)`);
    }
    const videoPath = fileURLToPath(cfg.videoSrc);
    const introSeconds = cfg.timeline.reduce((a, b) => a + b, 0);
    const clipSeconds = cfg.clipEnd - cfg.clipStart;
    const introFrames = Math.round(introSeconds * FPS);
    console.log(`rendering ${introFrames} frames (${introSeconds}s) + ${clipSeconds}s clip from ${path.basename(videoPath)} → ${outPath}`);

    await page.evaluate(RENDER_HOOKS);

    // Frames stream straight into ffmpeg as PNGs; ffmpeg appends the letterboxed clip + audio.
    const ffmpeg = run("ffmpeg", [
      "-hide_banner", "-loglevel", "error", "-y",
      "-f", "image2pipe", "-framerate", String(FPS), "-i", "-",
      "-ss", String(cfg.clipStart), "-t", String(clipSeconds), "-i", videoPath,
      "-f", "lavfi", "-t", String(introFrames / FPS), "-i", "anullsrc=r=48000:cl=stereo",
      "-filter_complex",
      `[0:v]fps=${FPS},format=yuv422p10le,setsar=1[v0];` +
      `[1:v]scale=${WIDTH}:-2,pad=${WIDTH}:${HEIGHT}:(ow-iw)/2:(oh-ih)/2:black,fps=${FPS},format=yuv422p10le,setsar=1[v1];` +
      `[1:a]volume=${cfg.volume},aresample=48000[a1];` +
      `[v0][2:a][v1][a1]concat=n=2:v=1:a=1[v][a]`,
      "-map", "[v]", "-map", "[a]",
      "-c:v", "prores_ks", "-profile:v", "2", "-c:a", "pcm_s16le",
      outPath,
    ]);

    const starts = cfg.timeline.map((_, i) => cfg.timeline.slice(0, i).reduce((a, b) => a + b, 0));
    for (let f = 0; f < introFrames; f++) {
      const t = f / FPS;
      let i = starts.length - 1;
      while (starts[i] > t) i--;
      await page.evaluate(`__seek(${i}, ${t - starts[i]}, ${t})`);
      const { data } = await page.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
      if (!ffmpeg.proc.stdin.write(Buffer.from(data, "base64"))) {
        await new Promise((r) => ffmpeg.proc.stdin.once("drain", r));
      }
      if (f % FPS === 0) process.stdout.write(`\r  frame ${f}/${introFrames}`);
    }
    process.stdout.write(`\r  frame ${introFrames}/${introFrames}\n`);
    ffmpeg.proc.stdin.end();
    page.ws.close();
    await ffmpeg.done;
    console.log(`done: ${outPath}`);
  } finally {
    const exited = new Promise((r) => chrome.once("exit", r));
    chrome.kill();
    await exited;  // Chrome keeps writing to its profile until it's fully down
    fs.rmSync(userDataDir, { recursive: true, force: true });
  }
}

module.exports = { launchChrome, connectToPage, WIDTH, HEIGHT };

if (require.main === module) {
  main().catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
