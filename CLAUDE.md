# Is This AI OK — Steam Shorts

YouTube Shorts and TikToks about Steam games with a full price of $5 or less. The audience has a **$5/month gaming budget**, so every video answers "is this worth your one $5 shot this month?", not just "is this game good?"

**Who does what.** The creator writes and records the reaction, captures any gameplay, and makes the calls on quality and on what gets featured. The agent sources data, builds each video around the creator's reaction, renders it, and brings choices back to the creator rather than making them.

## Formats

1. **Games Under Five** — the channel's format. "Games under five." → 15–20s of the game's own trailer, no narration (show, don't tell) → a Steam-style info card (title, reviews, length, price) → the creator's ~10s reaction, captioned under the card → a Steam window where the pointer clicks Add to Cart. *Built; see below.*
2. **No Fiver in the USA** — a game that's ≤$5 in another country but more than $5 in the US, plus why (regional pricing). Commentary only: never give purchase or region-switching instructions. *Idea.*
3. **What If This Fiver Met [Big Game]** — a standout mechanic from a ≤$5 game, imagined inside a popular game. Candidates come from notes made while working Games Under Five, not from fresh research. *Idea.*

Formats 2–3 are still ideas. Discuss them freely, but don't build tooling or pin down structure for them unless asked.

The channel no longer makes its earlier formats ("This Fiver Just Dropped", "Scratch That Itch for a Fiver"). Their videos stay in `videos/`, but don't build new ones or extend their tooling.

A rule for every format: its sound effects never change from video to video, because the consistency is what makes them a recognizable cue.

## Games Under Five

- **Candidates:** full (non-sale) price ≤$5, so a game discounted down to $5 from a higher price doesn't qualify. Released recently. Quality is the creator's read of the reviews; there's no score threshold while we're still experimenting. Exceptions are the creator's call (Ultimate Drummer, $5.99, was made anyway).
- **How:** the `games-under-five` skill (`.claude/skills/games-under-five/`). `SOURCING.md` covers finding and vetting candidates. `SKILL.md` covers turning a game, its trailer and the creator's reaction into the video and rendering it to an `.mp4`. The scripts are in `src/`, and the deck template is `src/template/`.
- **Working agreements:**
  - The reaction is the creator's own words. The agent supplies sourced facts to react to, and when asked, corrects grammar and checks facts without rewriting the voice. No dashes in anything they'll say or read on screen.
  - Copy a shared recording into the repo immediately; Voice Memos' temp copies vanish within minutes.
  - The creator previews the video in a browser (press **p**) before anything is rendered.
  - Render only after the creator approves the preview.
  - The 1-bit classic-Mac look is the series style for our own on-screen chrome; Steam's UI is drawn in Steam's colours.
  - On-screen text stays inside TikTok's safe zones (`social_network/tiktok/safe_zones.png`).
  - Videos always use the full price, never a sale price; discounts come and go.
  - `verdict` / `featured_date` in `data/ledger.csv` are the creator's to fill in. Check the ledger before featuring a game, to avoid repeats.

## Repo layout

- `data/` — sourcing only: `candidates/format1.json` (the running candidate list; the name is historical), `reviews/` (+ `reviews/community/` when the review API is blocked), `details/` (the per-game record a video starts from), `developers/` (who made it, and their other Steam games), `games/`, `ledger.csv`.
- `src/` — all code: sourcing scripts, the video pipeline, the deck template (`src/template/`).
- `assets/` — Steam button art and logo, and the recorded sounds every video shares (coin bag, button click, the "Games under five" line).
- `docs/` — the repo's GitHub Pages site, for Steam/game side projects that aren't videos. `docs/game-slots/` is the friend group's slot machine for picking what to play next (its own `README.md` covers the game list and odds).
- `analysis/` — side research outside the video formats (e.g. player-count drop-off after launch for AAA live-service games).
- `social_network/` — channel art and per-platform metadata, including the YouTube and TikTok upload schedules.
- `videos/<appid>-<slug>/` — everything for one video: `script.md`, the reaction recording (`voiceover.wav` → `voiceover.m4a`), `trailer.mp4`, `header.jpg`, the deck (`index.html` + `game.js`) and the rendered `<appid>.mp4`.

## Environment

- No web-search tool. Sourcing means direct URLs or Steam's own endpoints (no API key).
- Network access is sandboxed and domain-allowlisted in `.claude/apple/dangerous_allowed_domains.csv`: Steam store/community, SteamDB, SteamCharts, SteamSpy, and the Steam CDN hosts for trailers and header images. Never change the allowlist without the creator's explicit OK.
- SteamDB and SteamCharts may be scripted against for historical player counts (`analysis/`). Keep requests polite: cache responses, and fetch one page at a time.

## Not in scope

Recording the reaction and capturing gameplay happen in the creator's own apps. This repo produces everything else: data, sourced facts, and the rendered, upload-ready video.
