# Format 1 sourcing — finding and vetting candidates

Everything before a video exists: which new ≤$5 games are worth one, and the data a deck is built from (`data/details/<appid>.json`). No API key needed anywhere.

## The pipeline

1. **Refresh candidates** — `python3 src/find_new_releases.py` (full price ≤$5, released within the lookback window). Prints the new/updated `steam_id` lists to stderr.
2. **Pull reviews** for the ones worth a look — `python3 src/get_reviews.py <appid>` → `data/reviews/<appid>.json` (every review, cursor-paginated). `python3 src/sample_reviews.py` prints 10 random reviews + stats per game in `data/reviews/`.
3. **Surface the reviews for the creator.** Review counts this fresh are too low for a numeric score to mean anything, and there's deliberately no threshold. Whether a game is "good" is the creator's call from reading them.
4. **Details for the shortlist** — `python3 src/get_details.py <appid> [<appid> …]` → `data/details/<appid>.json`: price (incl. `is_full_price_under_5`), dev/publisher, contact, description, artwork (**header image, trailer URLs**), SteamSpy tags, and a runtime proxy from the reviews' logged playtime. This is the video pipeline's input (SKILL.md).
5. **Ledger** — check `data/ledger.csv` before featuring a game (avoid repeats); `verdict` / `featured_date` are filled in by hand.

`lookup_game.py` (`python3 src/lookup_game.py <appid>`) is the older one-shot alternative to steps 2 + 4: appdetails + appreviews summary with a handful of sample reviews (`reviewer_personaname` / `reviewer_profile_url` for on-screen attribution) + SteamSpy, into `data/games/<appid>.json` (a different schema from `data/details/`). Also logs to the ledger.

## find_new_releases.py

Search-only — the only network call is Steam's `search/results` page (plain HTML, not `json=1`), filtered server-side to price≤$5 + Games + hide-F2P. Every row already embeds release date, final price, the pre-discount ("full") price, discount %, and tag ids, so no `appdetails` call is needed.

Two sort modes via `--sort-by`:
- `released` (default) — `Released_DESC`, cutoff is `max(release_date in format1.json) - 1 day` (falls back to `--days` if the file is empty). Stops as soon as a row crosses the cutoff — fast, incremental, the normal day-to-day mode.
- `reviews` — `Reviews_DESC`, cutoff is a fixed `--days`-day window from today. Recent low-review games are scattered through the whole filtered catalog under this sort, so there's **no early exit** — it pages through the entire pool (~200+ pages). Slow; an occasional full re-scan if you suspect the incremental mode missed something.

Other flags: `--max-price` (cents), `--days` (fallback lookback, only matters when `format1.json` is empty), `--cc` (country code), `--no-save` (dry run, stdout only).

**Diff/merge.** `data/candidates/format1.json` is a running, never-pruned list of every game Format 1 has surfaced. Each run diffs the fresh pool against it by `steam_id`:
- **New** — not in the file yet → added.
- **Updated** — already there, and the fresh `review_count` is an actual, higher number → entry overwritten.
- **Same** — fresh `review_count` is `null` or no higher → untouched. A `null` never overwrites a known count.

`review_count` / `review_score_desc` come only from the search row's review tooltip, which Steam populates once a game has ~10+ reviews; below that both are `null` and there's no fallback call. Price and release date are the only hard filters.

## Storage

- `data/candidates/format1.json` — running candidate list (above). One file, updated in place, not snapshotted.
- `data/reviews/<appid>.json` — all reviews (`get_reviews.py`).
- `data/details/<appid>.json` — per-game details (`get_details.py`); the video pipeline's input.
- `data/games/<appid>.json` — `lookup_game.py` records (older schema).
- `data/ledger.csv` — `steam_id, title, format, date_sourced, verdict, featured_date, notes`; one row per game ever looked up. Source of truth for "already covered?".

## Known gaps / quirks

- `is_full_price_under_5` (details, lookup_game.py) and `full_price_usd` (find_new_releases.py) check the **pre-discount** price — this is what enforces "reject if discounted down to $5 from a higher base price". A discounted ≤$5 game is fine; the outro shows the badge + strike-through.
- SteamSpy `tags` are often empty for very new games (it lags Steam by days to weeks); fall back to `genres`. SteamSpy playtime is almost always 0 this early — hence the reviews-based runtime proxy in details (total playtime at time of review, not completion time).
- `contact.*` is whatever the developer typed into Steam — sometimes blank, sometimes in the wrong field.
- Review `profile_url` is sometimes a vanity URL (`/id/<name>/`), sometimes `/profiles/<steamid64>/`. Anything deeper about a reviewer needs a Steam Web API key — deliberately out of scope.
- Steam's storefront rate-limits hard (429s under ~1 req/s sustained) and throws transient 5xx; every script paces requests (~1.5s) and retries. A `--sort-by reviews` re-scan just takes a while.
- No Steam Deck badge via `appdetails`, but it's filterable at search level (`deck_compatibility=2/3`).
- Other search filters if a later format needs them: `tags=` / `untags=` (community tag ids — verified working), `deck_compatibility=`, `controllersupport=`, `developer=` / `publisher=` / `franchise=`, `category2=` / `category3=`. Tag id → name: `store.steampowered.com/tagdata/populartags/english`.
- Network is domain-allowlisted (`.claude/apple/dangerous_allowed_domains.csv`): `store.steampowered.com`, `steamdb.info`, `steamspy.com`, `steamcommunity.com`, and the two Steam CDN hosts `video.akamai.steamstatic.com` (trailers) and `shared.akamai.steamstatic.com` (header images, screenshots).
