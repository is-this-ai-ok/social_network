# Is This AI OK — Steam Shorts

YouTube Shorts about Steam games with a full price of $5 or less. The audience has a **$5/month gaming budget**, so every video answers "is this worth your one $5 shot this month?", not just "is this game good?"

**Who does what.** The creator records the voiceover, captures any gameplay, does the final edit, and makes the calls on quality and on what gets featured. The agent sources data, drafts scripts, builds decks and renders them, and brings choices back to the creator rather than making them.

## Formats

1. **This Fiver Just Dropped** — a new release worth your fiver. *Built; see below.*
2. **Scratch That Itch for a Fiver** — "liked [big game]? this ≤$5 game scratches the same itch." The mechanics have to genuinely match, not just share a genre tag. *In progress: first video is VESSELS → Resident Evil; deck is `src/format2_template/`, see the format1 skill.*
3. **No Fiver in the USA** — a game that's ≤$5 in another country but more than $5 in the US, plus why (regional pricing). Commentary only: never give purchase or region-switching instructions. *Idea.*
4. **What If This Fiver Met [Big Game]** — a standout mechanic from a ≤$5 game, imagined inside a popular game. Candidates come from notes made while working Formats 1 and 2, not from fresh research. *Idea.*

Formats 3–4 are still ideas. Discuss them freely, but don't build tooling or pin down structure for them unless asked.

A rule for every format: its sound effects never change from video to video, because the consistency is what makes them a recognizable cue.

## Format 1

- **Candidates:** full (non-sale) price ≤$5, so a game discounted down to $5 from a higher price doesn't qualify. Released recently. Quality is the creator's read of the reviews; there's no score threshold while we're still experimenting.
- **How:** the `format1` skill (`.claude/skills/format1/`). `SOURCING.md` covers finding and vetting candidates. `SKILL.md` covers turning a game plus the creator's voice memo into a video: a 1-bit intro → trailer → Steam outro deck, synced to the voiceover, then rendered to an `.mp4`. The scripts are in `src/`, and the deck template is `src/format1_template/`.
- **Working agreements:**
  - Copy a shared voice memo into the repo immediately; Voice Memos' temp copies vanish within minutes.
  - The creator previews the deck in a browser (press **p**) before anything is rendered.
  - Render only after the creator approves the preview.
  - The 1-bit classic-Mac look is the series style.
  - Decks and voiceovers always use the full price, never a sale price; discounts come and go.
  - `verdict` / `featured_date` in `data/ledger.csv` are the creator's to fill in. Check the ledger before featuring a game, to avoid repeats.

## Repo layout

- `data/` — sourcing only: `candidates/format1.json` (running candidate list), `reviews/`, `details/` (the per-game record a video starts from), `games/`, `ledger.csv`.
- `src/` — all code: sourcing scripts, the video pipeline, the deck template.
- `assets/` — Steam button art and logo, shared by every deck.
- `analysis/` — side research outside the video formats (e.g. player-count drop-off after launch for AAA live-service games).
- `videos/<appid>-<slug>/` — everything for one video: `script.md`, voiceover, `trailer.mp4`, `header.jpg`, the deck (`index.html` + `game.js`), and the rendered `.mp4` (older videos: `.mov`).

## Environment

- No web-search tool. Sourcing means direct URLs or Steam's own endpoints (no API key).
- Network access is sandboxed and domain-allowlisted in `.claude/apple/dangerous_allowed_domains.csv`: Steam store/community, SteamDB, SteamCharts, SteamSpy, and the Steam CDN hosts for trailers and header images. Never change the allowlist without the creator's explicit OK.
- SteamDB and SteamCharts may be scripted against for historical player counts (`analysis/`). Keep requests polite: cache responses, and fetch one page at a time.

## Not in scope

Voiceover recording, gameplay capture, and final editing all happen in the creator's own apps. This repo produces the inputs: data, scripts, and (for Format 1) the rendered deck the editor cuts in.
