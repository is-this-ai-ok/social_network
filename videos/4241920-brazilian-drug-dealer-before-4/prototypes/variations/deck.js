// Shared click-through player for the Format 1 intro → trailer → outro variations.
//
// Page contract:
//   <div id="stage"> <section class="scene">…</section> … </div>
//   - Scenes play in DOM order. Each click reveals the current scene's next .step (DOM order);
//     once all steps are shown, the next click moves to the next scene. After the last scene it wraps.
//   - A scene gets .play when shown, so `.scene.play .x { animation: … }` restarts on every visit.
//     A step gets .on when revealed: `.step.on .x { animation: … }`.
//   - One scene has class .clip and contains <video id="video">. It plays CLIP_START→CLIP_END and holds.
//     Elements inside it with data-at (and optional data-until) — seconds from the clip's start — get .on
//     while the clip is in that window. Omit data-until to keep a caption up once it appears.
//   - Elements with data-split get each character wrapped in <span class="ch" style="--i:n"> at load,
//     for per-character typing/stagger effects: `.x .ch { animation-delay: calc(var(--i) * 40ms) }`.
//   - Optional: window.DECK = { clipStart, clipEnd, volume, voice } before this script.
//   - Auto mode (p): give every .scene and .step a data-cue — seconds into the voiceover (cfg.voice)
//     at which it's revealed. p restarts from the first scene and plays the voiceover, revealing
//     each one on its cue (DOM order = click order). Any manual navigation stops it.
//
// Keys: Space/→/Enter next · ← previous scene · Esc first scene · p auto-play with voiceover
//       f fullscreen · c crop/letterbox trailer · ↑/↓ trailer volume. The tab title shows the current scene number.
(() => {
  const cfg = { clipStart: 10, clipEnd: 20, volume: 0.3, ...(window.DECK || {}) };
  const stage = document.getElementById("stage");
  const scenes = [...stage.querySelectorAll(":scope > .scene")];
  const video = document.getElementById("video");
  const baseTitle = document.title;
  if (video) video.volume = cfg.volume;
  let cur = -1;

  for (const el of document.querySelectorAll("[data-split]")) {
    let i = 0;
    const wrap = (node) => {
      for (const child of [...node.childNodes]) {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          for (const c of child.textContent) {
            if (c === " " || c === "\n") { frag.append(c); continue; }
            const s = document.createElement("span");
            s.className = "ch";
            s.style.setProperty("--i", i++);
            s.textContent = c;
            frag.append(s);
          }
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          wrap(child);
        }
      }
    };
    wrap(el);
    el.style.setProperty("--n", i);
  }

  // Per-frame while the clip plays: toggle timed captions, and stop exactly at clipEnd.
  function tick() {
    const scene = scenes[cur];
    if (!scene?.classList.contains("clip")) return;
    const t = Math.min(video.currentTime, cfg.clipEnd - 0.01) - cfg.clipStart;
    for (const el of scene.querySelectorAll("[data-at]")) {
      el.classList.toggle("on", t >= +el.dataset.at && t < +(el.dataset.until ?? Infinity));
    }
    if (video.currentTime >= cfg.clipEnd) {
      video.pause();
      video.currentTime = cfg.clipEnd;
      return;
    }
    if (!video.paused) requestAnimationFrame(tick);
  }

  function show(i) {
    cur = Math.max(0, Math.min(scenes.length - 1, i));
    const scene = scenes[cur];
    for (const s of scenes) {
      s.classList.toggle("active", s === scene);
      s.classList.remove("play");
    }
    scene.querySelectorAll(".step, [data-at]").forEach((el) => el.classList.remove("on"));
    void scene.offsetWidth;  // force reflow so animations restart
    scene.classList.add("play");
    stage.classList.toggle("on-clip", scene.classList.contains("clip"));
    video?.pause();
    if (scene.classList.contains("clip")) {
      video.currentTime = cfg.clipStart;
      video.play().then(() => requestAnimationFrame(tick));
    }
    document.title = `${cur + 1}/${scenes.length} · ${baseTitle}`;
  }

  function advance() {
    const next = scenes[cur].querySelector(".step:not(.on)");
    if (next) next.classList.add("on");
    else show((cur + 1) % scenes.length);
  }

  // Auto mode: cues are read against the voiceover's own clock (or wall time without one).
  const voice = cfg.voice && new Audio(cfg.voice);
  let auto = 0;
  function stopAuto() {
    cancelAnimationFrame(auto);
    auto = 0;
    voice?.pause();
  }
  function startAuto() {
    stopAuto();
    const cues = [...stage.querySelectorAll(":scope > .scene, :scope > .scene .step")].map((el) => +el.dataset.cue);
    const t0 = performance.now();
    let k = 1;
    show(0);
    if (voice) { voice.currentTime = 0; voice.play(); }
    const run = () => {
      const t = voice ? voice.currentTime : (performance.now() - t0) / 1000;
      while (k < cues.length && t >= cues[k]) { k++; advance(); }
      auto = k < cues.length ? requestAnimationFrame(run) : 0;
    };
    auto = requestAnimationFrame(run);
  }

  document.addEventListener("click", () => { stopAuto(); advance(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === " " || e.key === "ArrowRight" || e.key === "Enter") { e.preventDefault(); stopAuto(); advance(); }
    if (e.key === "ArrowLeft") { stopAuto(); show(cur - 1); }
    if (e.key === "Escape") { stopAuto(); show(0); }
    if (e.key === "p") startAuto();
    if (e.key === "f") document.documentElement.requestFullscreen?.();
    if (e.key === "c") video?.classList.toggle("crop");
    if (e.key === "ArrowUp" && video) { e.preventDefault(); video.volume = Math.min(1, video.volume + 0.1); }
    if (e.key === "ArrowDown" && video) { e.preventDefault(); video.volume = Math.max(0, video.volume - 0.1); }
  });

  window.deck = { show, advance, startAuto, stopAuto, scenes, cfg, get index() { return cur; } };
  show(0);
})();
