// Chance that wheels 2 and 3 each copy wheel 1, by try number since the last win.
// Tries 1-2 are plain luck; try 5 always wins.
const MATCH_ODDS = [0, 0, 0.6, 0.85, 1];

const N = GAMES.length;
const STEP = 360 / N;
const FACE_H = 144 + 8; // poster height plus a gap between posters on the drum
const RADIUS = FACE_H / 2 / Math.tan(Math.PI / N);

const $ = (sel) => document.querySelector(sel);
const stage = $("#stage");
const machine = $("#machine");
const msg = $("#msg");
const slot = $("#slot");
const token = $("#token");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const rand = (n) => Math.floor(Math.random() * n);

let scale = 1;
let tries = 0;
let busy = false;

function fit() {
  scale = Math.min(innerWidth / 560, innerHeight / 940);
  stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
  document.documentElement.style.setProperty("--s", scale);
  // Resizing wipes the coin pile, so leave the canvas alone mid-win (e.g. Safari's address bar moving).
  if (!coins.running && !$("#prize").classList.contains("show")) sizeCoinCanvas();
}

/* ---------- sound, all synthesized ---------- */

let ac, master, noiseBuf;
let muted = false;
let lastTick = 0;

function audio() {
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain();
    master.gain.value = muted ? 0 : 0.7;
    master.connect(ac.destination);
    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ac.state === "suspended") ac.resume();
  return ac;
}

// One oscillator note. `hold` keeps it at full volume until the end instead of decaying.
function tone({ f = 440, f2, type = "sine", at = 0, d = 0.2, v = 0.3, hold = false, vib = 0 }) {
  if (!ac) return;
  const t0 = ac.currentTime + at;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t0);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d);
  if (vib) {
    const lfo = ac.createOscillator();
    const lg = ac.createGain();
    lfo.frequency.value = 6;
    lg.gain.value = vib;
    lfo.connect(lg).connect(o.frequency);
    lfo.start(t0);
    lfo.stop(t0 + d + 0.05);
  }
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(v, t0 + 0.008);
  if (hold) g.gain.setValueAtTime(v, t0 + d - 0.06);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
  o.connect(g).connect(master);
  o.start(t0);
  o.stop(t0 + d + 0.05);
}

function noise({ f = 3000, f2, q = 1, kind = "bandpass", at = 0, d = 0.05, v = 0.2 }) {
  if (!ac) return;
  const t0 = ac.currentTime + at;
  const s = ac.createBufferSource();
  const filt = ac.createBiquadFilter();
  const g = ac.createGain();
  s.buffer = noiseBuf;
  filt.type = kind;
  filt.Q.value = q;
  filt.frequency.setValueAtTime(f, t0);
  if (f2) filt.frequency.exponentialRampToValueAtTime(f2, t0 + d);
  g.gain.setValueAtTime(v, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
  s.connect(filt).connect(g).connect(master);
  s.start(t0, Math.random() * 0.5);
  s.stop(t0 + d + 0.05);
}

const sfx = {
  pickup() { tone({ f: 1400, f2: 1900, d: 0.08, v: 0.08, type: "triangle" }); },
  clink() {
    tone({ f: 2350, d: 0.35, v: 0.14 });
    tone({ f: 3720, d: 0.22, v: 0.08 });
    tone({ f: 5210, d: 0.12, v: 0.05 });
    noise({ f: 6000, d: 0.03, v: 0.2 });
  },
  clunk() {
    tone({ f: 150, f2: 55, d: 0.22, v: 0.55, at: 0.25 });
    noise({ f: 700, kind: "lowpass", d: 0.1, v: 0.4, at: 0.25 });
    for (let i = 0; i < 4; i++) noise({ f: 1800, q: 6, d: 0.03, v: 0.12, at: 0.05 + i * 0.05 });
  },
  lever() {
    noise({ f: 400, f2: 1600, q: 2, d: 0.3, v: 0.25 });
    tone({ f: 90, f2: 60, d: 0.2, v: 0.4, at: 0.3 });
  },
  tick() {
    const now = performance.now();
    if (now - lastTick < 40) return;
    lastTick = now;
    noise({ f: 2600, q: 5, d: 0.025, v: 0.16 });
  },
  stop() {
    tone({ f: 110, f2: 45, d: 0.18, v: 0.55 });
    noise({ f: 1500, q: 2, d: 0.06, v: 0.3 });
  },
  tease(d) {
    tone({ f: 220, f2: 880, type: "sawtooth", d, v: 0.05, hold: true, vib: 12 });
    tone({ f: 330, f2: 1320, type: "square", d, v: 0.025, hold: true, vib: 18 });
  },
  fail() {
    [311, 294, 277].forEach((f, i) => tone({ f, type: "square", at: i * 0.28, d: 0.26, v: 0.08, hold: true }));
    tone({ f: 262, f2: 240, type: "square", at: 0.84, d: 0.8, v: 0.08, hold: true, vib: 8 });
  },
  fanfare() {
    [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone({ f, type: "square", at: i * 0.1, d: 0.12, v: 0.09 }));
    [1047, 1319, 1568].forEach((f) => tone({ f, type: "square", at: 0.6, d: 0.9, v: 0.06, hold: true, vib: 10 }));
    for (let i = 0; i < 10; i++) tone({ f: 2000 + Math.random() * 3000, at: 0.6 + i * 0.07, d: 0.2, v: 0.05 });
  },
  coin() {
    if (Math.random() < 0.5) return;
    const f = 2200 + Math.random() * 2400;
    tone({ f, d: 0.18, v: 0.05 });
    tone({ f: f * 1.5, d: 0.1, v: 0.025 });
  },
  boing() { tone({ f: 180, f2: 950, d: 0.35, v: 0.3, vib: 30 }); },
  open() {
    noise({ f: 300, f2: 5000, q: 3, d: 0.6, v: 0.25 });
    tone({ f: 200, f2: 1400, type: "triangle", d: 0.6, v: 0.12 });
  },
  holo() {
    tone({ f: 600, f2: 1800, d: 0.5, v: 0.1, vib: 40 });
    tone({ f: 110, type: "sawtooth", d: 1.8, v: 0.03, hold: true, vib: 2 });
    [880, 1320, 1760].forEach((f, i) => tone({ f, at: 0.4 + i * 0.12, d: 0.5, v: 0.06 }));
  },
};

$("#mute").addEventListener("click", () => {
  muted = !muted;
  $("#mute").innerHTML = muted ? "&#128263;" : "&#128266;";
  if (master) master.gain.value = muted ? 0 : 0.7;
});

/* ---------- reels ---------- */

function shuffled(n) {
  const a = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    const j = rand(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const reels = [...document.querySelectorAll(".reel")].map((el) => {
  const drum = el.querySelector(".drum");
  // Each reel gets its own order, like real slot strips; pos[game] is where that game sits.
  const order = shuffled(N);
  const pos = [];
  order.forEach((g, p) => {
    pos[g] = p;
    const face = document.createElement("div");
    face.className = "face";
    face.style.transform = `rotateX(${-p * STEP}deg) translateZ(${RADIUS}px)`;
    const img = document.createElement("img");
    img.src = `img/${GAMES[g].id}.jpg`;
    img.alt = GAMES[g].title;
    img.draggable = false;
    face.append(img);
    drum.append(face);
  });
  const reel = { el, drum, inner: el.querySelector(".reel-inner"), pos, angle: 0 };
  setAngle(reel, pos[rand(N)] * STEP);
  return reel;
});

function setAngle(reel, a) {
  reel.angle = a;
  reel.drum.style.transform = `translateZ(${-RADIUS}px) rotateX(${a}deg)`;
}

// Spins at least four full turns (posters moving down), overshoots a little, and settles on `game`.
function spinTo(reel, game, dur) {
  return new Promise((done) => {
    const base = reel.pos[game] * STEP;
    const from = reel.angle;
    const to = base + 360 * Math.floor((from - 360 * 4 - base) / 360);
    const over = STEP * 0.35;
    const t0 = performance.now();
    let lastCell = Math.round(from / STEP);
    let lastA = from;
    let lastT = t0;

    function frame(now) {
      const t = Math.min(1, (now - t0) / dur);
      let a;
      if (t < 0.86) a = from + (to - over - from) * (1 - Math.pow(1 - t / 0.86, 3));
      else a = to - over + over * (1 - Math.pow(1 - (t - 0.86) / 0.14, 2));
      setAngle(reel, a);

      const cell = Math.round(a / STEP);
      if (cell !== lastCell) { lastCell = cell; sfx.tick(); }
      const speed = Math.abs(a - lastA) / Math.max(1, now - lastT);
      lastA = a;
      lastT = now;
      reel.inner.style.filter = speed > 0.2 ? `blur(${Math.min(4, speed * 1.8).toFixed(1)}px)` : "none";

      if (t < 1) return requestAnimationFrame(frame);
      reel.inner.style.filter = "none";
      setAngle(reel, ((to % 360) + 360) % 360);
      done();
    }
    requestAnimationFrame(frame);
  });
}

function pickResult() {
  const first = rand(N);
  const odds = MATCH_ODDS[Math.min(tries, MATCH_ODDS.length) - 1];
  const follow = () => (Math.random() < odds ? first : rand(N));
  return [first, follow(), follow()];
}

/* ---------- display ---------- */

function setMsg(text, { gold = false, flash = false } = {}) {
  msg.textContent = text;
  msg.classList.toggle("gold", gold);
  msg.classList.remove("flash");
  if (flash) { void msg.offsetWidth; msg.classList.add("flash"); }
}

function setLuck() {
  document.querySelectorAll("#luck i").forEach((el, i) => el.classList.toggle("on", i < tries));
}

function setBusy(b) {
  busy = b;
  document.body.classList.toggle("busy", b);
  machine.classList.toggle("busy", b);
}

/* ---------- token drag ---------- */

let drag = null;

token.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  audio();
  if (busy) {
    token.animate([{ transform: "translateX(-5px)" }, { transform: "translateX(5px)" }, { transform: "none" }], { duration: 200 });
    return;
  }
  token.setPointerCapture(e.pointerId);
  const r = token.getBoundingClientRect();
  const el = document.createElement("div");
  el.className = "token floating";
  document.body.append(el);
  drag = { el, dx: e.clientX - r.left, dy: e.clientY - r.top, x: r.left, y: r.top };
  moveDrag(e);
  token.classList.add("gone");
  sfx.pickup();
});

function overSlot(x, y) {
  const r = slot.getBoundingClientRect();
  const pad = 26 * scale;
  return x > r.left - pad && x < r.right + pad && y > r.top - pad && y < r.bottom + pad;
}

function moveDrag(e) {
  drag.x = e.clientX - drag.dx;
  drag.y = e.clientY - drag.dy;
  drag.el.style.transform = `translate(${drag.x}px, ${drag.y}px)`;
  slot.classList.toggle("hot", overSlot(e.clientX, e.clientY));
}

token.addEventListener("pointermove", (e) => { if (drag) moveDrag(e); });

token.addEventListener("pointerup", (e) => {
  audio(); // iOS only unlocks Web Audio on a touch release, not on the press
  if (!drag) return;
  const d = drag;
  drag = null;
  slot.classList.remove("hot");
  if (overSlot(e.clientX, e.clientY)) insertToken(d);
  else returnToken(d);
});

token.addEventListener("pointercancel", () => {
  if (!drag) return;
  returnToken(drag);
  drag = null;
});

function returnToken(d) {
  const r = token.getBoundingClientRect();
  d.el.animate(
    [{ transform: `translate(${d.x}px, ${d.y}px)` }, { transform: `translate(${r.left}px, ${r.top}px)` }],
    { duration: 300, easing: "cubic-bezier(.3,1.4,.5,1)" }
  ).onfinish = () => {
    d.el.remove();
    token.classList.remove("gone");
  };
}

async function insertToken(d) {
  setBusy(true);
  $("#hint").classList.add("hide");
  const s = slot.querySelector(".slot").getBoundingClientRect();
  const size = 60 * scale;
  const x = s.left + s.width / 2 - size / 2;
  const y = s.top + s.height / 2 - size / 2;
  const at = `translate(${x}px, ${y}px)`;
  const anim = d.el.animate(
    [
      { transform: `translate(${d.x}px, ${d.y}px)` },
      { transform: at, offset: 0.35 },
      { transform: `${at} rotateY(84deg)`, offset: 0.6 },
      { transform: `${at} rotateY(84deg) scale(.55)`, opacity: 0 },
    ],
    { duration: 520, easing: "ease-in", fill: "forwards" }
  );
  await wait(180);
  sfx.clink();
  await anim.finished;
  d.el.remove();
  sfx.clunk();
  slot.classList.add("accept");
  await wait(750);
  slot.classList.remove("accept");
  token.classList.remove("gone");
  token.classList.add("refill");
  setTimeout(() => token.classList.remove("refill"), 400);
  play();
}

/* ---------- a round ---------- */

async function play() {
  tries++;
  setLuck();
  machine.classList.remove("fail");
  setMsg(tries >= 3 ? "LUCK IS RISING..." : "GOOD LUCK!");

  const lever = $("#lever");
  lever.classList.remove("pull");
  void lever.offsetWidth;
  lever.classList.add("pull");
  sfx.lever();
  await wait(350);

  const res = pickResult();
  const tease = res[0] === res[1];
  const durs = [1900, 2600, tease ? 4600 : 3300];
  await Promise.all(
    reels.map((r, i) =>
      spinTo(r, res[i], durs[i]).then(() => {
        sfx.stop();
        if (i === 1 && tease) {
          reels[2].el.classList.add("hot");
          setMsg("ONE MORE...", { gold: true });
          sfx.tease((durs[2] - durs[1]) / 1000);
        }
      })
    )
  );
  reels[2].el.classList.remove("hot");

  if (res[0] === res[1] && res[1] === res[2]) return win(res[0]);

  const close = res[0] === res[1] || res[1] === res[2] || res[0] === res[2];
  machine.classList.add("fail", "shake");
  setMsg(close ? "SO CLOSE!" : "NO MATCH", { flash: true });
  sfx.fail();
  await wait(1600);
  machine.classList.remove("shake", "fail");
  setMsg("INSERT ANOTHER TOKEN");
  setBusy(false);
}

async function win(g) {
  machine.classList.add("win");
  reels.forEach((r) => r.el.classList.add("winner"));
  setMsg("JACKPOT!", { gold: true, flash: true });
  sfx.fanfare();
  await wait(900);
  $("#dim").classList.add("on");
  pour(420, 3600);
  await wait(1700);
  showPrize(GAMES[g]);
}

/* ---------- prize: cartridge + hologram ---------- */

const cart = $("#cart");
const tpl = $("#cartFace");
cart.querySelectorAll(".half .face").forEach((f) => f.append(tpl.content.cloneNode(true)));

async function showPrize(game) {
  const url = `https://store.steampowered.com/app/${game.id}/`;
  cart.querySelectorAll(".label img").forEach((img) => (img.src = `img/${game.id}.jpg`));
  cart.querySelectorAll(".label span").forEach((s) => (s.textContent = game.title));
  $("#holo").href = url;
  $("#holoPoster").src = `img/${game.id}.jpg`;
  $("#holoTitle").textContent = game.title;
  $("#holoNote").textContent = game.note || "";

  $("#prize").classList.add("show");
  cart.classList.add("pop");
  sfx.boing();
  await wait(1700);
  cart.classList.add("open");
  sfx.open();
  await wait(450);
  $("#beam").classList.add("on");
  $("#holo").classList.add("on");
  sfx.holo();
  await wait(900);
  $("#again").classList.add("on");
}

$("#again").addEventListener("click", () => {
  $("#prize").classList.remove("show");
  cart.classList.remove("pop", "open");
  $("#beam").classList.remove("on");
  $("#holo").classList.remove("on");
  $("#again").classList.remove("on");
  $("#dim").classList.remove("on");
  machine.classList.remove("win");
  reels.forEach((r) => r.el.classList.remove("winner"));
  clearCoins();
  tries = 0;
  setLuck();
  setMsg("INSERT TOKEN");
  setBusy(false);
});

/* ---------- gold coins ---------- */

const cv = $("#coins");
const ctx = cv.getContext("2d");
const pile = document.createElement("canvas");
const pctx = pile.getContext("2d");
const COL = 4;
const coins = { list: [], heights: [], toSpawn: 0, rate: 0, acc: 0, running: false };

const sprite = (() => {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  const gr = g.createRadialGradient(24, 22, 3, 32, 32, 32);
  gr.addColorStop(0, "#fff7c8");
  gr.addColorStop(0.45, "#ffcb2e");
  gr.addColorStop(0.85, "#c98a00");
  gr.addColorStop(1, "#7a5200");
  g.fillStyle = gr;
  g.beginPath();
  g.arc(32, 32, 31, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = "rgba(125, 75, 0, .75)";
  g.lineWidth = 3;
  g.beginPath();
  g.arc(32, 32, 23, 0, Math.PI * 2);
  g.stroke();
  g.fillStyle = "rgba(135, 85, 0, .85)";
  g.font = "bold 28px Georgia, serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("$", 32, 34);
  return c;
})();

function sizeCoinCanvas() {
  const dpr = devicePixelRatio || 1;
  for (const c of [cv, pile]) {
    c.width = innerWidth * dpr;
    c.height = innerHeight * dpr;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  coins.heights = new Array(Math.ceil(innerWidth / COL) + 1).fill(0);
}

function clearCoins() {
  coins.list = [];
  coins.toSpawn = 0;
  pctx.clearRect(0, 0, innerWidth, innerHeight);
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  coins.heights.fill(0);
}

function pour(n, ms) {
  coins.toSpawn = n;
  coins.rate = n / (ms / 16.7);
  coins.acc = 0;
  if (!coins.running) { coins.running = true; requestAnimationFrame(coinFrame); }
}

function spawnCoin() {
  const m = $("#trayMouth").getBoundingClientRect();
  const k = Math.max(0.7, scale);
  coins.list.push({
    x: m.left + m.width / 2 + (Math.random() - 0.5) * m.width * 0.6,
    y: m.top + m.height * 0.4,
    vx: (Math.random() - 0.5) * 16 * k,
    vy: -(5 + Math.random() * 13) * k,
    g: 0.45 * k,
    r: (11 + Math.random() * 5) * k,
    ph: Math.random() * 6,
    spin: 0.15 + Math.random() * 0.3,
  });
  sfx.coin();
}

function heightAt(x) {
  const h = coins.heights;
  return h[Math.max(0, Math.min(h.length - 1, Math.floor(x / COL)))];
}

function settle(c, floor) {
  const y = floor - c.r * 0.35;
  pctx.fillStyle = "rgba(90, 55, 0, .9)";
  pctx.beginPath();
  pctx.ellipse(c.x, y + 3, c.r, c.r * 0.4, 0, 0, Math.PI * 2);
  pctx.fill();
  pctx.drawImage(sprite, c.x - c.r, y - c.r * 0.4, c.r * 2, c.r * 0.8);
  const cap = innerHeight * 0.16;
  const span = Math.ceil(c.r / COL);
  const mid = Math.floor(c.x / COL);
  for (let i = -span; i <= span; i++) {
    const j = mid + i;
    if (j < 0 || j >= coins.heights.length) continue;
    coins.heights[j] = Math.min(cap, coins.heights[j] + c.r * 0.45 * (1 - Math.abs(i) / (span + 1)));
  }
  if (Math.random() < 0.3) sfx.coin();
}

function coinFrame() {
  const W = innerWidth;
  const H = innerHeight;
  coins.acc += coins.rate;
  while (coins.acc >= 1 && coins.toSpawn > 0) { spawnCoin(); coins.acc--; coins.toSpawn--; }

  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(pile, 0, 0, W, H);
  for (let i = coins.list.length - 1; i >= 0; i--) {
    const c = coins.list[i];
    c.vy += c.g;
    c.x += c.vx;
    c.y += c.vy;
    c.ph += c.spin;
    if (c.x < -40 || c.x > W + 40) { coins.list.splice(i, 1); continue; }
    const floor = H - heightAt(c.x);
    if (c.vy > 0 && c.y + c.r * 0.4 >= floor) { settle(c, floor); coins.list.splice(i, 1); continue; }
    const sx = Math.max(0.12, Math.abs(Math.cos(c.ph)));
    ctx.drawImage(sprite, c.x - c.r * sx, c.y - c.r, c.r * 2 * sx, c.r * 2);
  }
  if (coins.toSpawn > 0 || coins.list.length) requestAnimationFrame(coinFrame);
  else coins.running = false;
}

/* ---------- start ---------- */

document.querySelectorAll(".bulbs").forEach((b) => {
  for (let i = 0; i < 14; i++) b.append(document.createElement("i"));
});
addEventListener("resize", fit);
fit();
