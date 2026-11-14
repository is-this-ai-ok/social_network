# Is This AI OK: Steam Shorts

Tooling behind a YouTube Shorts / TikTok channel about Steam games with a **full price of $5 or less**. The audience has a $5/month gaming budget, so every video answers one question: *is this worth your one $5 shot this month?*

The creator writes and records the reaction and makes the calls on what gets featured. This repo does everything else: it finds and vets candidate games, gathers sourced facts, builds each video (an animated 1-bit "deck" around the game's trailer and the creator's reaction), and renders it to a ready-to-upload MP4.

## Formats

| | Format | Status |
|---|---|---|
| 1 | **Games Under Five**: the game's own trailer, a Steam-style info card, and the creator's reaction | built |
| 2 | **No Fiver in the USA**: ≤$5 abroad, more than $5 in the US (regional pricing) | idea |
| 3 | **What If This Fiver Met [Big Game]**: a ≤$5 game's standout mechanic inside a popular game | idea |

Ground rules: always the full price, never a sale price, and a format's sound effects never change from video to video. The channel's earlier formats ("This Fiver Just Dropped", "Scratch That Itch for a Fiver") are retired; their videos stay in `videos/`.

## How a video gets made

A video runs about 25–35s. The intro is a 1-bit "GAMES UNDER $5" dialog that a money bag drops onto, with the creator saying "Games under five." Then 15–20s of the game's trailer plays in a 4:5 window with no narration. A Steam-style info card follows (title, All Reviews, length, price), with the trailer ducked underneath. The creator's ~10s reaction plays next, captioned right under the card. It ends on a Steam browser window where the pointer clicks Add to Cart.

```bash
# 1. Source candidates (full price ≤ $5, recent releases)
python3 src/find_new_releases.py --days 21
python3 src/get_reviews.py <appid> ...          # or src/community_reviews.py if the review API is blocked
python3 src/get_details.py <appid> ...

# 2. Build a video for one game
python3 src/fetch_assets.py <appid>             # trailer.mp4 + header.jpg
python3 src/new_video.py <appid>                # copy the deck template, write game.js + script.md
#    fill in game.js (name, rating, length, clip start), then, with the creator's recording in the folder:
python3 src/prep_voice.py <appid> videos/<appid>-<slug>/voiceover.wav   # trim + normalize
#    word times from whisper-cli → the timeline and captions in game.js

# 3. Check it, preview it, render it
node src/snap_times.js videos/<appid>-<slug>    # screenshots at set seconds, unsafe zones tinted
#    open videos/<appid>-<slug>/index.html in Chrome, press p to play it
node src/render_video_v2.js videos/<appid>-<slug>   # → <appid>.mp4, 1080×1920 H.264/AAC
```

The full step-by-step guide is in [`.claude/skills/games-under-five/SKILL.md`](.claude/skills/games-under-five/SKILL.md); sourcing is in [`SOURCING.md`](.claude/skills/games-under-five/SOURCING.md). A video is rendered only after the creator approves the browser preview.

## Repo layout

```
data/            sourcing only
  candidates/      running candidate list
  reviews/         every Steam review per game
  details/         the per-game record a video starts from
  ledger.csv       what's been sourced/featured (verdict + featured_date are the creator's)
src/             all code: sourcing scripts, voiceover prep, deck templates, renderers
  template/        the deck every video copies (format1_template/, format2_template/: retired formats)
assets/          Steam button art, logo and the shared sound effects
videos/<appid>-<slug>/
                 everything for one video: script.md, the reaction recording, the deck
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
