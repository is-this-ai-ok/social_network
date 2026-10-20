#!/usr/bin/env node
// Render social_network/brand.html to the channel-art PNGs, in headless Chrome.
//
// Usage: node social_network/render_brand.js
//        → social_network/avatar.png (800×800, the profile picture on every platform),
//          youtube/banner.png (2048×1152) and youtube/watermark.png (150×150, transparent)
//
// The page dithers the videos' header.jpg files, which needs pixel access, so the repo is served
// over a throwaway local HTTP server rather than opened as file://.

const fs = require("node:fs");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");
const { launchChrome, connectToPage } = require("../src/render.js");

const ROOT = path.resolve(__dirname, "..");
const OUT = { avatar: "avatar.png", banner: "youtube/banner.png", watermark: "youtube/watermark.png" };
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".jpg": "image/jpeg", ".png": "image/png" };

async function main() {
  const server = http.createServer((req, res) => {
    const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (!file.startsWith(ROOT) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] ?? "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const base = `http://127.0.0.1:${server.address().port}/social_network/brand.html`;

  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "brand-chrome-"));
  const { proc: chrome, browserWs } = await launchChrome(userDataDir);
  try {
    const page = await connectToPage(browserWs);
    await page.send("Page.enable");
    for (const which of Object.keys(OUT)) {
      const loaded = page.once("Page.loadEventFired");
      await page.send("Page.navigate", { url: `${base}?which=${which}` });
      await loaded;
      const [width, height] = await page.evaluate("window.ready");
      await page.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
      await page.send("Emulation.setDefaultBackgroundColorOverride", which === "watermark" ? { color: { r: 0, g: 0, b: 0, a: 0 } } : {});
      const { data } = await page.send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width, height, scale: 1 } });
      const out = path.join(__dirname, OUT[which]);
      fs.writeFileSync(out, Buffer.from(data, "base64"));
      console.log(`${path.relative(ROOT, out)}  ${width}×${height}  ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
    }
  } finally {
    const exited = new Promise((r) => chrome.once("exit", r));
    chrome.kill();
    await exited;
    server.close();
    fs.rmSync(userDataDir, { recursive: true, force: true });
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
