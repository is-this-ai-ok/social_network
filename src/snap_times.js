#!/usr/bin/env node
// Play a Games Under Five deck in real time (auto mode, as if you pressed p) and screenshot it at
// set seconds, with the TikTok unsafe zones tinted red (social_network/tiktok/safe_zones.png), so you
// can check text placement and that each scene lands. Real time, so shots can be a frame or two late;
// the renderer is the exact version.
//
// Usage: [TIMES=0.3,10,19.6,30.2] node src/snap_times.js <videos/<appid>-<slug> | page.html> [outdir]
//        (default outdir: /tmp/snap_times/<folder>; tile them with ffmpeg ... hstack if you want one image)
const fs = require("node:fs"), os = require("node:os"), path = require("node:path");
const { pathToFileURL } = require("node:url");
const { launchChrome, connectToPage } = require("./render.js");
const TIMES = (process.env.TIMES || "0.12,0.3,0.5,0.62,3,12,18.8,19.0,19.4,20,22,25.5,29,30.8,31.0,31.15,31.5").split(",").map(Number);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  let [page_, out] = process.argv.slice(2);
  if (!page_) { console.error("usage: [TIMES=...] node src/snap_times.js <videos/<appid>-<slug> | page.html> [outdir]"); process.exit(2); }
  if (fs.statSync(page_).isDirectory()) {
    const dir = page_;
    page_ = fs.existsSync(path.join(dir, "index_v2.html")) ? path.join(dir, "index_v2.html") : path.join(dir, "index.html");
    out ??= path.join("/tmp/snap_times", path.basename(path.resolve(dir)));
  }
  out ??= path.join("/tmp/snap_times", path.basename(page_, ".html"));
  fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  const { proc, browserWs } = await launchChrome(fs.mkdtempSync(path.join(os.tmpdir(), "v2-")));
  const errors = [];
  try {
    const page = await connectToPage(browserWs);
    await page.send("Page.enable"); await page.send("Runtime.enable");
    page.ws.addEventListener("message", (m) => { const d = JSON.parse(m.data); if (d.method === "Runtime.exceptionThrown") errors.push(d.params.exceptionDetails.exception?.description ?? d.params.exceptionDetails.text); });
    await page.send("Emulation.setDeviceMetricsOverride", { width: 540, height: 960, deviceScaleFactor: 1, mobile: false });
    const loaded = page.once("Page.loadEventFired");
    await page.send("Page.navigate", { url: pathToFileURL(path.resolve(page_)).href });
    await loaded;
    await page.evaluate(`Promise.all([document.fonts.ready, window.deckReady]).then(() => true)`);
    await page.evaluate(`new Promise((r) => { const v = document.getElementById("video"); if (v.readyState >= 2) return r(true); v.addEventListener("loadeddata", () => r(true), { once: true }); setTimeout(() => r(false), 5000); })`);
    await page.evaluate(`document.head.insertAdjacentHTML("beforeend", "<style>html,body{cursor:none!important}</style>");
      document.getElementById("stage").insertAdjacentHTML("beforeend",
        '<div style="position:absolute;inset:0;z-index:99;pointer-events:none">' +
        '<div style="position:absolute;left:0;right:0;top:0;height:7.92%;background:rgba(255,0,0,.25)"></div>' +
        '<div style="position:absolute;left:0;right:0;top:80%;bottom:0;background:rgba(255,0,0,.25)"></div>' +
        '<div style="position:absolute;left:87.04%;right:0;top:38.02%;height:41.98%;background:rgba(255,0,0,.25)"></div></div>'); true`);
    await page.evaluate("deck.startAuto(), true");
    const t0 = Date.now();
    for (const [i, t] of TIMES.entries()) {
      await sleep(Math.max(0, t * 1000 - (Date.now() - t0)));
      const real = (Date.now() - t0) / 1000;
      const { data } = await page.send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync(path.join(out, `${String(i).padStart(2, "0")}.png`), Buffer.from(data, "base64"));
      console.log(`${i} t=${real.toFixed(2)}`);
    }
  } finally { proc.kill(); }
  if (errors.length) console.log("PAGE ERRORS:\n" + errors.join("\n"));
})();
