# Sourcing: finding and vetting candidates

Everything before a video exists: which new ≤$5 games are worth one, and the data a deck is built from (`data/details/<appid>.json`). No API key needed anywhere.

## The pipeline

1. **Refresh candidates** — `python3 src/find_new_releases.py [--days N]` (full price ≤$5, released within the lookback window; pass `--days` when the creator names a time frame, see below). Prints the new/updated `steam_id` lists to stderr, plus a `Needs reviews:` line for step 2.
2. **Pull reviews** for every ID on the `Needs reviews:` line — `python3 src/get_reviews.py <appid> [<appid> …]` → `data/reviews/<appid>.json` (every review, cursor-paginated). `python3 src/sample_reviews.py` prints 10 random reviews + stats per game in `data/reviews/`.
   - **If the appreviews API is blocked** (every request 302s to the store homepage; it happened for hours after a long `find_new_releases.py` scan), use `python3 src/community_reviews.py <appid> […]`: the store page's All Reviews row plus up to ~60 reviews scraped from the community pages, into `data/reviews/community/<appid>.json`. Enough to read and quote, not every review.
3. **Surface the reviews for the creator.** Review counts this fresh are too low for a numeric score to mean anything, and there's deliberately no threshold. Whether a game is "good" is the creator's call from reading them.
4. **Details for the shortlist** — `python3 src/get_details.py <appid> [<appid> …]` → `data/details/<appid>.json`: price (incl. `is_full_price_under_5`), dev/publisher, contact, description, artwork (**header image, trailer URLs**), SteamSpy tags, and a runtime proxy from the reviews' logged playtime. This is the video pipeline's input (SKILL.md). It works without a reviews file (the runtime proxy is just empty).
5. **Developer profile for the shortlist** — `python3 src/developer_info.py <appid> [<appid> …]` → `data/developers/<appid>.json` (needs step 4's details): developer/publisher, self-published or not, contact, outbound links in the store description, and every other game Steam lists under each developer and publisher name (release date, price, review summary). Useful for spotting a proven dev (a string of Very Positive games) versus a shovelware pipeline (dozens of near-identical titles a week apart). Steam only: the developer's own site and socials are listed, not fetched. For the person behind the game, `python3 src/ddg_search.py "<query>" […]` searches DuckDuckGo (allowlisted) and prints titles, URLs and snippets. The pages behind the results still need their domains allowed, so cite what the snippets say and link the source.
6. **Ledger** — check `data/ledger.csv` before featuring a game (avoid repeats); `verdict` / `featured_date` are filled in by hand.

`lookup_game.py` (`python3 src/lookup_game.py <appid>`) is the older one-shot alternative to steps 2 + 4: appdetails + appreviews summary with a handful of sample reviews (`reviewer_personaname` / `reviewer_profile_url` for on-screen attribution) + SteamSpy, into `data/games/<appid>.json` (a different schema from `data/details/`). Also logs to the ledger.

## find_new_releases.py

Search-only — the only network call is Steam's `search/results` page (plain HTML, not `json=1`), filtered server-side to price≤$5 + Games + hide-F2P. Every row already embeds release date, final price, the pre-discount ("full") price, discount %, and tag ids, so no `appdetails` call is needed.

Two sort modes via `--sort-by`:
- `released` (default) — `Released_DESC`. Stops as soon as a row crosses the cutoff, so it's fast however long the window is. The cutoff is `--days N` back from today when given; otherwise `max(release_date in format1.json) - 1 day` (30 days if the file is empty).
  - **When the creator asks for new releases "from X ago" / "in the last X"**, run `python3 src/find_new_releases.py --days <X in days>` (e.g. 3 weeks → `--days 21`). Use this mode, not `reviews`: a release-date scan over the window also refreshes review counts for every game in it.
  - With no time frame given, run it with no flags (incremental from the newest known release).
- `reviews` — `Reviews_DESC`, cutoff is a fixed `--days`-day window from today. Recent low-review games are scattered through the whole filtered catalog under this sort, so there's **no early exit** — it pages through the entire pool (~200+ pages). Slow (~340 pages, ~10 min); only for a suspected miss that a `released` scan wouldn't catch. Never use it just to get a fixed window. That's `released --days N`.

Other flags: `--max-price` (cents), `--days` (lookback from today; see above), `--cc` (country code), `--no-save` (dry run, stdout only).

**Diff/merge.** `data/candidates/format1.json` is a running, never-pruned list of every game sourcing has surfaced. Each run diffs the fresh pool against it by `steam_id`:
- **New** — not in the file yet → added.
- **Updated** — already there, and the fresh `review_count` is an actual, higher number → entry overwritten.
- **Same** — fresh `review_count` is `null` or no higher → untouched. A `null` never overwrites a known count.

**Needs reviews.** New or Updated games (count went `null` → N, or rose) whose `review_count` is 10+. `null` or under-10 counts are skipped until a later run shows 10+. Every ID on this list gets `get_reviews.py` (step 2), so a rising count always means a fresh pull.

`review_count` / `review_score_desc` come only from the search row's review tooltip, which Steam populates once a game has ~10+ reviews; below that both are `null` and there's no fallback call. Price and release date are the only hard filters.

## Storage

- `data/candidates/format1.json` — running candidate list (above). One file, updated in place, not snapshotted. (The `format1` in the name, and in the ledger's `format` column, is historical: it's the one candidate list.)
- `data/reviews/<appid>.json` — all reviews (`get_reviews.py`); `data/reviews/community/<appid>.json` — the fallback sample (`community_reviews.py`).
- `data/details/<appid>.json` — per-game details (`get_details.py`); the video pipeline's input.
- `data/developers/<appid>.json` — developer/publisher profile and Steam catalog (`developer_info.py`).
- `data/games/<appid>.json` — `lookup_game.py` records (older schema).
- `data/ledger.csv` — `steam_id, title, format, date_sourced, verdict, featured_date, notes`; one row per game ever looked up. Source of truth for "already covered?".

## Known gaps / quirks

- `is_full_price_under_5` (details, lookup_game.py) and `full_price_usd` (find_new_releases.py) check the **pre-discount** price — this is what enforces "reject if discounted down to $5 from a higher base price". A discounted ≤$5 game is fine; the video still shows its full price. Over $5 full price is out unless the creator decides otherwise (Ultimate Drummer, $5.99, was their call); `new_video.py` warns.
- **The info card's rating is the store page's "All Reviews" row** (Steam purchases only): `community_reviews.py` prints it, or read it off the page. The search-row tooltip `find_new_releases.py` records counts all purchases, so it runs a little higher. Under ~10 reviews Steam shows "N user reviews" with no score; the card shows exactly that.
- SteamSpy `tags` are often empty for very new games (it lags Steam by days to weeks); fall back to `genres`. SteamSpy playtime is almost always 0 this early — hence the reviews-based runtime proxy in details (total playtime at time of review, not completion time).
- `contact.*` is whatever the developer typed into Steam — sometimes blank, sometimes in the wrong field.
- Review `profile_url` is sometimes a vanity URL (`/id/<name>/`), sometimes `/profiles/<steamid64>/`. Anything deeper about a reviewer needs a Steam Web API key — deliberately out of scope.
- Steam's storefront rate-limits hard (429s under ~1 req/s sustained) and throws transient 5xx; every script paces requests (~1.5s) and retries. A `--sort-by reviews` re-scan just takes a while.
- No Steam Deck badge via `appdetails`, but it's filterable at search level (`deck_compatibility=2/3`).
- Other search filters if a later format needs them: `tags=` / `untags=` (community tag ids — verified working), `deck_compatibility=`, `controllersupport=`, `developer=` / `publisher=` / `franchise=`, `category2=` / `category3=`. Tag id → name: `store.steampowered.com/tagdata/populartags/english`.
- Network is domain-allowlisted (`.claude/apple/dangerous_allowed_domains.csv`): `store.steampowered.com`, `steamdb.info`, `steamspy.com`, `steamcommunity.com`, and the two Steam CDN hosts `video.akamai.steamstatic.com` (trailers) and `shared.akamai.steamstatic.com` (header images, screenshots).
