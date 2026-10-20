---
name: format1
description: Build a "This Fiver Just Dropped" (Format 1) Short end to end — sourcing candidates, then turning a game's data/details record + the creator's Voice Memos voiceover into the 1-bit intro → trailer → Steam-outro deck in videos/<appid>-<slug>/, auto-synced to the voiceover, and rendering it to an .mp4 once approved. Use when sourcing/refreshing Format 1 candidates, making a Format 1 video for a game, re-timing a deck to a new recording, or rendering one.
---

# Format 1 — This Fiver Just Dropped

**Layout.** `data/` is sourcing only (candidates, details, reviews, ledger). `src/` is all code. `assets/` is the shared Steam button art. Each video gets one folder, `videos/<appid>-<slug>/` (slug from the details title, e.g. `videos/4241920-brazilian-drug-dealer-before-4/`), holding everything for that video:

```
script.md                                   what the creator meant to say (+ notes)
voiceover_raw.m4a  voiceover.m4a  voiceover.json
trailer.mp4  header.jpg
index.html  game.js  deck.js  deck.css      the deck (copied from src/format1_template/)
<appid>.mp4                                 the render (older videos: <appid>.mov)
```

The deck plays **intro** (pouch + fiver drop + "THIS FIVER JUST DROPPED") → **trailer** (a clip of trailer.mp4 in a TRAILER.MOV window) → **outro** (a 1-bit pointer: Steam icon → search → wishlist → cart → payment), each scene and click landing on its word in the voiceover. Style is the 1-bit classic-Mac look (the series default). `src/videos.py` (`video_dir(appid)`) finds or creates the folder; every script below uses it.

Finding and vetting candidates comes first — see [SOURCING.md](SOURCING.md).

## What the creator gives you

1. **The game** — its appid. `data/details/<appid>.json` already exists (title, price, artwork incl. trailer + header image URLs). If not: `python3 src/get_details.py <appid>` (reads `data/reviews/<appid>.json`, from `src/get_reviews.py`).
2. **The voice memo** — a Voice Memos `.m4a`. Paths under `~/Library/Containers/com.apple.VoiceMemos/.../tmp/` are share-sheet temp copies that vanish within minutes: run `prep_voice.py` on it **immediately**, before anything else. If it's gone, ask them to Share → Save to Files and give you that path.
3. **The script they meant to say** — the embedded transcript mishears a lot ("5000 mustard games" = "$5 a month for games"); the script is what you place cues against. Save it to the folder's `script.md`. Three beats: HOOK "You've got $5 a month for games. And this fiver just dropped." → GAME pitch (any length) → ACTION "Go to Steam. Search '<name>.' Wishlist it, cart it, and for $X buy it." ($X is the full price, never a sale price)
4. Optionally, where in the trailer the clip should start. Otherwise pick it yourself (step 4).

## Workflow

Run from the repo root.

**1. Voiceover** (first — the memo may disappear):
```bash
python3 src/prep_voice.py <appid> "<memo.m4a>"
```
Creates the video folder if needed, keeps `voiceover_raw.m4a`, trims to speech ±0.1s, normalizes to -16 LUFS → `voiceover.m4a`, and prints/saves (`voiceover.json`) the **pauses** (exact) and the **transcript words** (rough, drift ~0.3s) on the trimmed timeline — the clock every cue uses. `--length 29.5` also speeds the speech up (pitch kept) to that length, so the render (voiceover + 0.5s) runs 30s. Use it only when the trimmed speech is more than 2s away from 30s. Within 28–32s, keep the creator's own pace. A recording already in the video folder (e.g. a `voiceover.wav`) is used in place. WAVs have no embedded transcript: get rough word times from `whisper-cli` (whisper.cpp) on the trimmed `voiceover.m4a` instead.

**2. Assets:**
```bash
python3 src/fetch_assets.py <appid>      # --trailer N for another trailer, --force to re-download
```
→ `trailer.mp4` (DASH segments fetched + muxed; this machine's ffmpeg has no DASH demuxer) and `header.jpg`. Both CDN hosts (`video.akamai.steamstatic.com`, `shared.akamai.steamstatic.com`) are on the project allowlist. Without a header.jpg the outro thumbnails fall back to a trailer frame.

**3. Deck:**
```bash
python3 src/new_video.py <appid>
```
Copies the template in, writes `game.js` with id and the full price from details (always full price, `discount: 0`; sales come and go), and a `script.md` stub if there's no script yet. Fill in the rest of `game.js`:

| field | what |
|---|---|
| `name` | the short name said in the voiceover and typed into search (`"Brazilian Drug Dealer Before 4"`, not the 150-char Steam title) |
| `titleLines` | trailer top bar, 1–2 lines, UPPERCASE, ~21 chars each (longer lines shrink to fit). Drawn in bold sans, not the 5×7 font, so any character works |
| `storeLines` | Steam-style title for store/suggestion/cart, 1–2 lines, normal case |
| `clipStart` | trailer.mp4 second the clip starts at |
| `captions` | the GAME pitch as text under the trailer: `[[second, "LINE 1\|LINE 2"], …]`, each chunk at its first word (voiceover clock) and up until the next; 1–3 lines of ~21 chars, bold sans like `titleLines`. Spell it from the script, time it from the transcript |
| `rating` (optional) | `{ desc: "Very Positive", count: 163 }`: Steam's "All Reviews" row (Steam purchases: `appreviews/<appid>?json=1&purchase_type=steam&language=all&num_per_page=0`), shown under the title from `cues.rating` |
| `playtime` (optional) | e.g. `"1–2 hours"` (store page claim / reviewer median), shown as a LENGTH row under the rating from `cues.playtime` |
| `cues.*` | seconds on the trimmed voiceover (below) |

**4. Cues and clip.** Map the script onto the transcript words, then land each cue:

| cue | put it at | why |
|---|---|---|
| `fiver` | ~0.33s before "fiver" | the bill lands .33s after its cue; the dialog pops at +.75s |
| `trailer` | inside the pause after "…just dropped" | scene cut |
| `outro` | inside the pause before "Go to Steam" | scene cut |
| `steam` | ~0.15s before "Steam" | double-click at +.14/+.19s, window open at +.41s |
| `search` | ~0.1s before "Search"; **≥ steam + 0.41** | click at +.11s, then typing: done at +.125 + 0.0175 × len(name), store page at +.215 after that |
| `wishlist` / `cart` / `buy` | ~0.15s before each word; each after the previous step has finished | press lands at +.15s; cart page opens .225s after `cart` |

Use `pauses` for the two scene cuts (exact); words are only a rough map. The trailer clip runs `outro − trailer` seconds from `clipStart` and must fit inside trailer.mp4. To choose `clipStart`, look at the trailer rather than guessing — skip logo/title cards, favour gameplay:
```bash
ffmpeg -v error -i videos/<folder>/trailer.mp4 -vf "fps=1/2,scale=320:-1,tile=6x5" -frames:v 1 /tmp/trailer_sheet.png   # one frame / 2s
```

**5. Preview.** `node src/snap.js videos/<folder>` → `/tmp/snap/<folder>/sheet.png` (every click-state; reports page errors) — check it yourself first. Then have the creator open `videos/<folder>/index.html` in Chrome (Safari blocks the `../../assets/` images from a local file) and press **p**: it plays from the top with the voiceover, every scene/step on its cue (clicks/arrows take over manually). Adjust `game.js` cues from their feedback ("the wishlist click is late by half a second").

**6. Render — only after the creator approves the preview.** Ask first; don't render unprompted.
```bash
node src/render_video.js videos/<folder>      # → videos/<folder>/<appid>.mp4
```
1080×1920 30fps H.264 (CRF 14, tune animation) + AAC 320k stereo MP4, uploadable as-is to YouTube and TikTok: frames stepped exactly in headless Chrome (trailer seeked per frame), SFX bounced offline from the page itself, mixed with the voiceover and the trailer's audio (deck volume 0.1) through a -1 dBFS limiter. ~2 min and ~5–40 MB for a 30s video (more motion in the trailer, bigger file). It refuses to run with TODO/null left in `game.js`, cues out of order, or a clip past the trailer's end. Spot-check a few frames afterwards (`ffmpeg -ss <t> -i … -frames:v 1 x.png`). A second argument writes elsewhere; the default overwrites the folder's `<appid>.mp4`.

## Changing the look

Per-video tweaks go in that video's `index.html` (it's a copy). Changes meant for every future video go in `src/format1_template/` (`index.html`, `deck.js`, `deck.css`); existing videos keep their copy until refreshed with `new_video.py <appid> --force` (keeps `game.js` and `script.md`). Template rules worth knowing before editing:
- `{placeholders}` in `data-*` attributes are filled from `game.js` at load (`{cues.fiver}`, `{price}`, …). Media paths are relative to the page (`trailer.mp4`, `header.jpg`, `voiceover.m4a`); shared art is `../../assets/`.
- The outro's `.s1`–`.s5` rules react to the latest click via `:has()` and **must stay in source order** — never append a rule for an earlier step after a later one (that's why the search step's length-dependent timings are `calc(var(--typed) …)` in place, not generated CSS).
- SFX are synthesized in the page (Web Audio), one handler per step at the same offsets as the CSS; keep them in sync. `window.renderSfx` replays the same handlers offline for the renderer. Per CLAUDE.md, a format's SFX never vary video to video.
- Animation timings are in seconds after a step's cue; the renderer and auto mode both read only `data-cue`, so moving a step never needs renderer changes.

## Files

- `src/prep_voice.py` · `fetch_assets.py` · `new_video.py` · `render_video.js` · `snap.js` — the pipeline above; `videos.py` — folder lookup; `render.js` — the older slide-deck renderer (its Chrome/DevTools helpers are shared with render_video.js and snap.js).
- `src/format1_template/` — `index.html`, `deck.js` (click-through + auto mode), `deck.css`.
- `videos/4241920-brazilian-drug-dealer-before-4/prototypes/` — earlier work on the first game: the 10 style prototypes the 1-bit deck came from, their draft scripts, and the first slide-deck version + its render. Not used by the pipeline.

## Format 2 — Scratch That Itch for a Fiver

The same pipeline and deck, with its own intro: `python3 src/new_video.py <appid> --format 2` copies `src/format2_template/`. The intro opens like Format 1: the typed budget line, and the $5 money bag drops in (same recorded coin-bag SFX). Then the bag gets itchy: it wiggles and itch rays jitter around it (no sound). A back scratcher slides in from the right and rakes the bag's side (a recorded scratch: `assets/scratch.js`, a .65s cut of `570220__ja20208__scratching-mus-152.mp3`), and the dialog opens out of the bag: **SCRATCH THAT / [big game's logo] / ITCH FOR A FIVER**. Trailer and outro are unchanged.

- `game.js` adds `itch: { name, logo }`. The logo is the big game's official artwork, saved in the video folder as `itch_logo.png` (Steam's `store_item_assets/steam/apps/<appid>/logo.png` when the big game is on Steam, or cropped from box art the creator supplies, kept as `itch_cover.png`). It's drawn smooth, not pixelated.
- Cues: `itch` replaces `fiver`. Put it just before "Scratch": the bag starts itching. `scratch` goes ~.75s before the big game's name: the back scratcher rakes for .5s and the dialog opens at +.75s, landing on the name. `trailer` is the pause after "…for a fiver".
- Hook: "You've got $5 a month for games. Scratch that <big game> itch for a fiver." (e.g. "PS1 Resident Evil"). The GAME pitch names the mechanics that genuinely match, backed by reviews, and says plainly what doesn't match. Keep scripts free of dashes; they read as AI-written.
