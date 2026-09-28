#!/usr/bin/env node
// Screenshot every click-state of a deck page (see src/format1_template/deck.js) in headless
// Chrome, and tile them into one contact sheet — a quick way to eyeball a deck or variation.
//
// Usage: node src/snap.js <page.html | video folder> [outdir]
//        (default outdir: /tmp/snap/<page name>, or the folder's name for an index.html)
//
// Animations run in real time; each state is captured WAIT_MS after its click. The trailer scene is
// captured at a few points so timed captions show up.

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { pathToFileURL } = require("node:url");
const { launchChrome, connectToPage } = require("./render.js");

const W = 540;
const H = 960;
const WAIT_MS = 1800;
const CLIP_SHOTS_S = [1.5, 5, 9];  // seconds into the trailer scene
const MAX_STATES = 60;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const pageArg = process.argv[2];
  if (!pageArg) {
    console.error("usage: node src/snap.js <page.html | video folder> [outdir]");
    process.exit(2);
  }
  let pagePath = path.resolve(pageArg);
  if (fs.statSync(pagePath).isDirectory()) pagePath = path.join(pagePath, "index.html");
  const name = path.basename(pagePath, ".html");
  const outDir = path.resolve(process.argv[3] ?? path.join("/tmp/snap", name === "index" ? path.basename(path.dirname(pagePath)) : name));
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "snap-chrome-"));
  const { proc: chrome, browserWs } = await launchChrome(userDataDir);
  const errors = [];
  try {
    const page = await connectToPage(browserWs);
    await page.send("Page.enable");
    await page.send("Runtime.enable");
    page.ws.addEventListener("message", (m) => {
      const d = JSON.parse(m.data);
      if (d.method === "Runtime.exceptionThrown") errors.push(d.params.exceptionDetails.exception?.description ?? d.params.exceptionDetails.text);
      if (d.method === "Runtime.consoleAPICalled" && d.params.type === "error") errors.push(d.params.args.map((a) => a.value ?? a.description).join(" "));
    });
    await page.send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false });
    const loaded = page.once("Page.loadEventFired");
    await page.send("Page.navigate", { url: pathToFileURL(pagePath).href });
    await loaded;
    await page.evaluate("document.fonts.ready.then(() => true)");
    await page.evaluate(`document.head.insertAdjacentHTML("beforeend", "<style>html,body{cursor:none!important}</style>")`);

    let n = 0;
    const shot = async (label) => {
      const { data } = await page.send("Page.captureScreenshot", { format: "png" });
      const file = path.join(outDir, `${String(++n).padStart(2, "0")}.png`);
      fs.writeFileSync(file, Buffer.from(data, "base64"));
      console.log(`${path.basename(file)}  ${label}`);
    };
    const state = () => page.evaluate(`({
      i: deck.index, n: deck.scenes.length,
      clip: deck.scenes[deck.index].classList.contains("clip"),
      steps: deck.scenes[deck.index].querySelectorAll(".step.on").length,
      id: deck.scenes[deck.index].id || "",
      videoErr: document.getElementById("video")?.error?.message ?? null,
    })`);

    for (let k = 0; k < MAX_STATES; k++) {
      const s = await state();
      const label = `scene ${s.i + 1}/${s.n}${s.id ? ` #${s.id}` : ""} step ${s.steps}`;
      if (s.clip) {
        let elapsed = 0;
        for (const t of CLIP_SHOTS_S) {
          await sleep(t * 1000 - elapsed);
          elapsed = t * 1000;
          await shot(`${label} @${t}s`);
        }
        if (s.videoErr) errors.push(`video: ${s.videoErr}`);
      } else {
        await sleep(WAIT_MS);
        await shot(label);
      }
      await page.evaluate("deck.advance()");
      if ((await state()).i === 0 && s.i !== 0) break;  // wrapped around
    }

    const cols = Math.min(n, 6);
    const rows = Math.ceil(n / cols);
    spawnSync("ffmpeg", [
      "-v", "error", "-y", "-framerate", "1", "-i", path.join(outDir, "%02d.png"),
      "-vf", `scale=270:-1,tile=${cols}x${rows}:padding=6:color=0x333333`, "-frames:v", "1",
      path.join(outDir, "sheet.png"),
    ], { stdio: "inherit" });
    console.log(`sheet: ${path.join(outDir, "sheet.png")}`);
    if (errors.length) console.log(`PAGE ERRORS:\n  ${errors.join("\n  ")}`);
    page.ws.close();
  } finally {
    const exited = new Promise((r) => chrome.once("exit", r));
    chrome.kill();
    await exited;
    fs.rmSync(userDataDir, { recursive: true, force: true });
  }
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
