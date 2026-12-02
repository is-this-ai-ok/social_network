#!/usr/bin/env node
// Render the ten channel-art variations in brand.html, then preview sheets that show each banner with
// YouTube's safe area marked, the phone crop with the avatar under it, and the avatar at small sizes.
//
// Usage: node social_network/brand_v2/render.js [v[:options] ...]     (default: all ten)
//        → brand_v2/out/NN-banner.png (2560×1440), NN-avatar.png (800×800), preview-1.png, preview-2.png

const fs = require("node:fs");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");
const { launchChrome, connectToPage } = require("../../src/render.js");

const DIR = __dirname, OUT = path.join(DIR, "out");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".jpg": "image/jpeg", ".png": "image/png" };

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const args = process.argv.slice(2);
  const server = http.createServer((req, res) => {
    const file = path.join(DIR, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (!file.startsWith(DIR) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] ?? "application/octet-stream", "cache-control": "no-store" });
    fs.createReadStream(file).pipe(res);
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const base = `http://127.0.0.1:${server.address().port}`;

  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "brand-chrome-"));
  const { proc: chrome, browserWs } = await launchChrome(userDataDir);
  try {
    const page = await connectToPage(browserWs);
    await page.send("Page.enable");
    const shot = async (url, file) => {
      const loaded = page.once("Page.loadEventFired");
      await page.send("Page.navigate", { url });
      await loaded;
      const [width, height] = await page.evaluate("window.ready");
      await page.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
      const { data } = await page.send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width, height, scale: 1 } });
      fs.writeFileSync(file, Buffer.from(data, "base64"));
      console.log(`${path.relative(DIR, file)}  ${width}×${height}`);
    };
    // an arg is a variation number, optionally with options: 1:face=happy&bg=map → out/01-face-happy-bg-map-*.png
    const jobs = args.length ? args : Array.from({ length: 10 }, (_, i) => String(i + 1));
    for (const job of jobs) {
      const [v, opts = ""] = job.split(":"), nn = String(v).padStart(2, "0");
      const tag = [nn, ...[...new URLSearchParams(opts)].flat()].join("-");
      for (const which of ["banner", "avatar"]) await shot(`${base}/brand.html?v=${v}&which=${which}&${opts}`, path.join(OUT, `${tag}-${which}.png`));
    }
    if (!args.some((a) => a.includes(":"))) for (const p of [1, 2]) await shot(`${base}/preview.html?page=${p}&t=${Date.now()}`, path.join(OUT, `preview-${p}.png`));
  } finally {
    const exited = new Promise((r) => chrome.once("exit", r));
    chrome.kill();
    await exited;
    server.close();
    fs.rmSync(userDataDir, { recursive: true, force: true });
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
