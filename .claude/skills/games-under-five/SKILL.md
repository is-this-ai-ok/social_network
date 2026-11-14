---
name: games-under-five
description: Build a "Games Under Five" Short end to end — sourcing ≤$5 Steam games, then turning a game's data/details record, its Steam trailer and the creator's recorded reaction into the 1-bit intro → gameplay → Steam-style info card + captioned reaction → Steam outro video in videos/<appid>-<slug>/, and rendering it to an .mp4 once approved. Use when sourcing or refreshing candidates, making a video for a game, adding or re-timing a reaction recording, or rendering one.
---

# Games Under Five

The channel's one format. A Short is: **intro** (~0.7s) → **gameplay** (15–20s of the Steam trailer at full volume, nothing of ours on it: show, don't tell) → **info card** (a Steam-store-style panel: title, All Reviews, length, price; the trailer ducks under it and keeps playing) → **reaction** (~10s of the creator's own take, recorded after the video's built, captioned right under the card) → **outro** (~0.8s: a Steam browser window, the pointer clicks Add to Cart). Roughly 25–35s; longer when the creator wants (Gildoria ran 46s).

**Layout.** `data/` is sourcing only (candidates, details, reviews, ledger). `src/` is all code. `assets/` holds the shared art and sounds. Each video gets one folder, `videos/<appid>-<slug>/` (`src/videos.py`, `video_dir(appid)`):

```
script.md                                     facts to react to (sourced), the reaction as recorded, notes
voiceover.wav  voiceover.m4a  voiceover.json  the creator's reaction: their recording, then prep_voice.py's output
trailer.mp4  header.jpg                       from fetch_assets.py
index.html  game.js  deck.js  deck.css        the deck (copied from src/template/) + the per-game values
<appid>.mp4                                   the render
```

The first seven videos in this layout (Farm to Fortune, Ultimate Drummer, Gildoria, Fractured, Rogue Jungle, In Full Bloom, Mycelarium) were built before the template existed: their deck is `index_v2.html`, and their `index.html` is an unused old-format copy. Both tools below pick `index_v2.html` when it's there.

Finding and vetting candidates comes first — see [SOURCING.md](SOURCING.md).

## Fixed for every video

Never vary these (CLAUDE.md: a format's sounds are its recognizable cue):
- **Intro:** the "GAMES UNDER $5" dialog, centred; the 1-bit money bag drops onto it with the recorded coin-bag sound (`assets/money_bag.js`); System-7 zoom rects open it out into the gameplay. The creator's line **"Games under five."** plays from the first frame: `assets/games_under_five.js`, cut from `assets/games_under_five.wav` (0.19–1.12s, sped up 1.35× with pitch kept to 0.69s, -16 LUFS).
- **Outro:** a Steam browser window at 95% width (white 1px stroke all round; title bar = Steam logo + "STEAM"), the game's name in the search bar with the blue magnifier button, header image, title, price, Add to Cart. The pointer glides to the button and clicks with `assets/button_click.js` (cut from `assets/707042__vilkas_sound__vs-button-click-05.mp3`); "✓ Added to your cart". No voice.
- **Info card:** Steam colours, top of the frame (y 9 in screen px); the app name, then `ALL REVIEWS:` / `LENGTH:` / `PRICE:` rows in one label style and one value style.
- **Look:** 1-bit classic-Mac for our own chrome (dialog, zoom rects, pointer, title bars); Steam's own UI is drawn in Steam's colours.
- **Safe area:** text stays inside TikTok's safe zone (`social_network/tiktok/safe_zones.png`). In the deck's screen px (135×240, 8× at 1080×1920): y 19–191, and x < 117 wherever y > 91 (the right-side buttons). The info card's top deliberately sits a little above y 19.

## Workflow

Run from the repo root.

**1. Folder + deck:**
```bash
python3 src/fetch_assets.py <appid>      # trailer.mp4 + header.jpg (--trailer N for another of the store's trailers, --force to re-download)
python3 src/new_video.py <appid>         # copies src/template/ in, writes game.js + a script.md stub
```
`fetch_assets.py` fetches DASH segments and muxes them (this machine's ffmpeg has no DASH demuxer); both Steam CDN hosts are on the allowlist.

**2. The trailer clip.** Look at the trailer rather than guessing:
```bash
ffmpeg -v error -i videos/<folder>/trailer.mp4 -vf "fps=1,scale=240:-1,tile=8x8" -frames:v 1 /tmp/sheet.png   # one frame per second
```
The clip runs `outro − trailer` seconds from `clipStart` and keeps playing under the info card and the reaction, so it needs **gameplay + 2s + the reaction's length** of usable footage (~30s), before any end card or logo. Skip studio logos and title cards at the start; the trailer's own captions/text cards are fine (the creator's call). When it's short:
- drop gameplay to 15s (still in the creator's 15–20s range), or
- use another of the store's trailers (`--trailer 1`), or join the gameplay from two (In Full Bloom: `trailer_announce.mp4` 20–46s + `trailer_launch.mp4` 18–37.5s, 0.4s crossfade, both kept beside the joined `trailer.mp4`; the join falls in the ducked reaction):
```bash
ffmpeg -ss A1 -t L1 -i first.mp4 -ss A2 -t L2 -i second.mp4 -filter_complex "[0:v]fps=30,settb=AVTB,setpts=PTS-STARTPTS[a];[1:v]fps=30,settb=AVTB,setpts=PTS-STARTPTS[b];[a][b]xfade=transition=fade:duration=0.4:offset=L1-0.4,format=yuv420p[v];[0:a]asetpts=PTS-STARTPTS[x];[1:a]asetpts=PTS-STARTPTS[y];[x][y]acrossfade=d=0.4[au]" -map "[v]" -map "[au]" -c:v libx264 -crf 16 -preset slow -c:a aac -b:a 256k -movflags +faststart trailer.mp4
```
The store page's description "extras" are wide banner loops; they crop badly into the 4:5 band.

**3. game.js** (`GAME`):

| field | what |
|---|---|
| `name` | the short name: the info card's title and what the outro types into search (`"Gildoria"`, not the full Steam title) |
| `storeLines` | the outro's store title, 1–2 lines (`["Gildoria - Organize a", "Dragon's Hoard"]`) |
| `price` / `fullPrice` | the full price, from details (never a sale price) |
| `rating` | the store page's All Reviews row (Steam purchases): `{ desc: "Very Positive", count: 461 }`; `{ desc: "3 user reviews", count: null }` when there's no score yet (shown grey) |
| `playtime` | the LENGTH row: store page claim and/or reviewer hours, e.g. `"2–3 hours"`, `"About 1 hour"`, `"20–30 minutes"` |
| `clipStart` | trailer.mp4 second the clip starts at |

and `GAME.v2`, the timeline in seconds from the start of the video:

| field | what |
|---|---|
| `trailer` | `.7`: intro → gameplay |
| `info` | `.7` + gameplay length (15–20s) |
| `voice` | `info + 2`: the reaction starts |
| `outro` | `voice` + `voiceover.m4a`'s length + `.15` |
| `end` | `outro + .8` |
| `fill` / `top` / `focus` | the gameplay band: 169 / 44 / 50 = a 4:5 window a little below centre, centre crop. 135 = 1:1, 240 = full height. A trailer with full-width text (Mycelarium's captions) gets cut at the sides at 4:5 |
| `duck` | trailer volume under the info card and reaction: `.15` (Farm to Fortune's render used `.25`) |
| `reaction` | captions: `[[second, "LINE 1\|LINE 2"], …]`, each chunk at its first word and up until the next |
| `cards` (optional) | pictures shown while they're mentioned: `[[second, until, "file.jpg", x, y, w], …]` (screen px). Gildoria shows the Steam headers of the five games named (`covered/<appid>.jpg`), popping in one by one in a grid under the captions, held until the next sentence |

Until the reaction is recorded, leave `new_video.py`'s 10s placeholder timeline.

**4. script.md: facts, then the creator's reaction.** Fill "Facts to react to" with what the game is, its hook, who made it, length and price, each quoted from the store page or reviews (`data/reviews/`, or `community_reviews.py`'s sample). Fact-check the store's claims too: platforms (`appdetails` → Windows/Mac/Linux), DLC/monetization, demos. The reaction is the creator's: they write it. When they share it, correct grammar only, keep their voice, no dashes (they read as AI-written), check its facts against the sources (prices of games it names, too), and say how long it'll run (~2.7 words/s) against the trailer footage. Save it under [REACTION].

**5. The recording.** The creator drops it in the folder as `voiceover.wav` (a Voice Memos share-sheet `.m4a` vanishes within minutes: copy it in immediately). A filename with odd characters (Voice Memos' "Project - 11:6:26, 2.16 PM.wav" trips ffprobe; a glob finds it) gets copied to `voiceover.wav` first. Make sure the file is the right game's (a Gildoria take once landed in Mycelarium's folder).
```bash
python3 src/prep_voice.py <appid> videos/<folder>/voiceover.wav   # trim to speech ±0.1s, -16 LUFS → voiceover.m4a (+ voiceover.json)
ffmpeg -v error -y -i videos/<folder>/voiceover.m4a -ar 16000 -ac 1 /tmp/vo.wav
whisper-cli -m "<models>/ggml-small.en.bin" -f /tmp/vo.wav -ml 1 -sow -oj -of /tmp/vo -np   # word times in /tmp/vo.json
```
(On this machine the model is at `~/Documents/hobby/The Finals/models/ggml-small.en.bin`.) The reaction plays at the creator's natural pace; only the fixed intro line is sped up. Then set `voice` / `outro` / `end` and the captions (`voice` + each chunk's first-word time). Captions follow **what was said**, which may not be the corrected draft; spell game names as on Steam (whisper hears "Diluted Wiki", "Quarantine Lapsort"). UPPERCASE, ~22 characters a line, 1–2 lines. Whisper may mishear the title itself: say so rather than guessing (a mispronounced "Mycelarium" got re-recorded).

**6. Preview.** Have the creator open `videos/<folder>/index.html` in Chrome (Safari blocks the `../../assets/` files from a local page) and press **p**: it plays on the wall clock, voiceover included. Check it yourself first:
```bash
TIMES=0.3,10,19.6,25,31 node src/snap_times.js videos/<folder>     # screenshots at those seconds, unsafe zones tinted red
```
Live headless playback can lag on a heavy trailer (a dark or black frame in a shot); the renderer seeks every frame, so the render won't.

**7. Render — only after the creator approves the preview.** Ask first; don't render unprompted.
```bash
node src/render_video_v2.js videos/<folder>        # → videos/<folder>/<appid>.mp4
```
1080×1920 30fps H.264 (CRF 14, tune animation) + AAC 320k: frames stepped in headless Chrome, the trailer seeked per frame, SFX and the intro line bounced offline from the page itself (`window.renderSfx`), mixed with the reaction (delayed to `voice`) and the trailer's audio (full volume, ducking to `duck` over .3s at `info`) through a -1 dBFS limiter. About 3 minutes for 30s. It refuses to run with TODO / null left in `game.js` or a clip past the trailer's end, and warns if the reaction runs past the outro. Afterwards spot-check frames (`ffmpeg -ss <t> -i … -frames:v 1 x.png`) and loudness per section (`ffmpeg -ss A -to B -i … -af ebur128=peak=true -f null -`): the reaction lands ~-16 LUFS. The trailers' own audio is not normalized yet, so gameplay ranges from about -21 to -8 LUFS from game to game; Ultimate Drummer's is much louder than the voice.

**8. Upload schedules.** Add a row per video to `social_network/youtube/upload_schedule.csv` (title "<name> $X on Steam", tags with likely misspellings) and `social_network/tiktok/upload_schedule.csv` (caption "<name> is $X on Steam. Worth your fiver? #steamgames #indiegames #… #…"), one a day at 3:00 PM PT continuing each file, TikTok two days behind YouTube.

## Optional: developer intro

When the creator wants to introduce the developer first (500 FINGER FILLET was the first): after the intro, the trailer starts **heavily blurred** and ducked while the creator's developer intro plays, captioned; when it ends the blur clears (.5s) and the trailer comes up to full for the gameplay. Everything after is unchanged. Set `GAME.v2.dev = { voice, end, duck, captions }`:
- `voice`: when `devintro.m4a` starts (~.9); `end`: the blur clears and the volume comes back, just after the intro ends; `duck`: trailer volume under it (.15); `captions`: like `reaction`.
- `info` becomes `dev.end` + the gameplay length, and the clip needs that much more footage (it plays blurred under the intro). Try to land `dev.end` on a strong trailer moment.
- `cards` can show what's mentioned (e.g. the developer's earlier game's Steam header) during the intro.
- The agent drafts the intro when asked, from sourced facts (`data/shortlist.md`, `data/developers/`), with no dashes. The creator records it as `devintro.wav`: `python3 src/prep_voice.py <appid> videos/<folder>/devintro.wav --name devintro` → `devintro.m4a`, then transcribe it like the reaction.
- The renderer mixes `devintro.m4a` in at `dev.voice` and follows the same volume curve. Without `v2.dev` the deck and the render are exactly as before.

**500 FINGER FILLET's format** (the creator's current choice, Nov 2026, for the shortlist): dev intro → the trailer runs uncut → outro, **30s** in all. No info card and no reaction: leave `info` / `voice` / `duck` out of `GAME.v2` and the template drops them (no `voiceover.m4a` needed). `outroClick: "header"`: the outro shows only the search, header image and title in a smaller centred window, and the pointer clicks the header image (same click sound). Upload titles in this format name the developer, not the price (creator's call, Nov 2026): YouTube "<name> by <developer>", TikTok "<name> by <developer>. Worth your fiver? #steamgames #indiegames #… #…"; the developer is the person's name where it's public and self-used (Heather Flowers, Hina Rogliano), else the studio. Gameplay = 30 − 0.8 − `dev.end`; set `clipStart` so the clip ends on a clean moment, ideally the trailer's own logo or title card (Boltz: `clipStart = 36.6 − (outro − trailer)`).

## Changing the look

Per-video tweaks go in that video's `index.html` (it's a copy). Changes for every future video go in `src/template/` (`index.html`, `deck.js`, `deck.css`); existing videos keep their copy until refreshed with `new_video.py <appid> --force` (keeps `game.js` and `script.md`). Things worth knowing first:
- `{placeholders}` in `data-*` attributes are filled from `game.js` at load (`{v2.info}`, `{name}`, `{price}`, …). Media paths are relative to the page (`trailer.mp4`, `header.jpg`, `voiceover.m4a`); shared art and sounds are `../../assets/`.
- Recorded sounds are base64 WAVs in `assets/*.js` (Chrome blocks `fetch()` from `file://`); each file's header says how it was cut. The page plays them live through Web Audio and bounces them offline for the renderer from the same `SFX` handlers, so the two always match.
- Scenes and steps reveal on `data-cue`; captions and cards toggle on `data-at` / `data-until` (seconds into the clip). The renderer reads only those, so timing changes never need renderer changes.

## Files

- `src/new_video.py` · `fetch_assets.py` · `prep_voice.py` · `render_video_v2.js` · `snap_times.js` — the pipeline above; `videos.py` — folder lookup; `render.js` — shared Chrome/DevTools helpers.
- `src/template/` — the deck: `index.html` (the whole video), `deck.js` (scene/step player + auto mode), `deck.css`.
- `assets/` — `money_bag.js`, `games_under_five.js`, `button_click.js` (+ their source recordings), the Steam button art and logo.
- Older videos (other folders) were made in formats the channel no longer makes; their decks, `src/format1_template/`, `src/format2_template/` and `src/render_video.js` are kept only so those folders still open.
