# Is This AI OK: Steam Shorts

Tooling behind a YouTube Shorts / TikTok channel about Steam games with a **full price of $5 or less**. The audience has a $5/month gaming budget, so every video answers one question: *is this worth your one $5 shot this month?*

The creator records the voiceover, does the final edit and makes the calls on what gets featured. This repo does everything else: it finds and vets candidate games, drafts scripts, builds an animated 1-bit "deck" synced to the voiceover, and renders it to a ready-to-upload MP4.

## Formats

| | Format | Status |
|---|---|---|
| 1 | **This Fiver Just Dropped**: a new release worth your fiver | built |
| 2 | **Scratch That Itch for a Fiver**: liked a big game? this ≤$5 game plays the same way | in progress (6 videos made) |
| 3 | **No Fiver in the USA**: ≤$5 abroad, more than $5 in the US (regional pricing) | idea |
| 4 | **What If This Fiver Met [Big Game]**: a ≤$5 game's standout mechanic inside a popular game | idea |

Ground rules: always the full price, never a sale price, and a format's sound effects never change from video to video.

## How a video gets made

Each video is intro → trailer → Steam outro, in a 1-bit classic-Mac style. The intro drops a money pouch and a fiver, the trailer plays in a `TRAILER.MOV` window with captions, and in the outro a pixel pointer searches Steam, wishlists the game, adds it to the cart and goes to checkout. Every scene and click lands on its word in the voiceover.

```bash
# 1. Source candidates (full price ≤ $5, recent releases)
python3 src/find_new_releases.py --days 21
python3 src/get_reviews.py <appid> ...
python3 src/get_details.py <appid> ...

# 2. Build a video for one game
python3 src/prep_voice.py <appid> "<voice memo.m4a>"   # trim + normalize, find pauses/words
python3 src/fetch_assets.py <appid>                    # trailer.mp4 + header.jpg
python3 src/new_video.py <appid> [--format 2]          # copy the deck template, write game.js

# 3. Check it, preview it, render it
node src/snap.js videos/<appid>-<slug>                 # contact sheet of every state
#    open videos/<appid>-<slug>/index.html in Chrome, press p to play it with the voiceover
node src/render_video.js videos/<appid>-<slug>         # → <appid>.mp4, 1080×1920 H.264/AAC
```

The full step-by-step guide (filling in `game.js`, placing cues, choosing the trailer clip) is in [`.claude/skills/format1/SKILL.md`](.claude/skills/format1/SKILL.md); sourcing is in [`SOURCING.md`](.claude/skills/format1/SOURCING.md). A deck is rendered only after the creator approves the browser preview.

## Repo layout

```
data/            sourcing only
  candidates/      running candidate list
  reviews/         every Steam review per game
  details/         the per-game record a video starts from
  ledger.csv       what's been sourced/featured (verdict + featured_date are the creator's)
src/             all code: sourcing scripts, voiceover prep, deck templates, renderers
  format1_template/, format2_template/
assets/          Steam button art, logo and the shared sound effects
videos/<appid>-<slug>/
                 everything for one video: script.md, voiceover timings, the deck
                 (index.html + game.js), and the rendered <appid>.mp4
social_network/  channel art + per-platform metadata
  brand.html, render_brand.js   draws the 1-bit profile picture, banner and watermark
  youtube/       banner, watermark, channel description, upload schedule (titles, tags)
  tiktok/        bio, upload schedule (captions), safe-zone reference
```

## Requirements

macOS with:

- **Python 3** (standard library only)
- **Node.js 22+** (uses the built-in `WebSocket`; no npm packages)
- **ffmpeg / ffprobe**
- **Google Chrome** (driven headless over the DevTools protocol for snapshots and renders)
- optionally **whisper-cli** (whisper.cpp) for word timings on WAV voiceovers

Sourcing uses Steam's own public endpoints (no API key) plus SteamSpy, SteamDB and SteamCharts.

## Not in git

Large or personal media stay local (see `.gitignore`): rendered videos (`.mp4` / older `.mov`), Steam trailers (re-downloadable with `fetch_assets.py`) and the voiceover recordings. A fresh clone can re-fetch trailers and click through decks, but auto-play (**p**) and rendering need the creator's voiceover files.

To regenerate the channel art: `node social_network/render_brand.js`.
