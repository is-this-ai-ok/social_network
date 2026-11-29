#!/usr/bin/env python3
"""Trailer triage: watch the newest <=$5 games' trailers one at a time and mark each yes / no.

Usage: python3 src/trailer_app.py [--port 8765] [--ahead 40] [--workers 4] [--max-height 720]
Then open http://localhost:8765 (keys are listed on the page); /marks lists every mark, newest
first, to flip or clear one; /review replays the "yes" trailers in random order to settle each one
as no, still yes, or "ready" (ready for a video).

Games come from data/candidates/format1.json (refresh it first with find_new_releases.py):
full price <=$5, released at least MIN_AGE_DAYS ago, at least one review, newest release first,
skipping games that already have a videos/ folder or a featured_date in the ledger. The candidate
list only knows review counts of 10+, so a background thread asks Steam's review histogram for the
rest (a game with none is re-asked the next day), then appdetails for each game's trailers, and
--workers threads download all of them, staying --ahead unmarked trailers in front of you, so
playback is local and instant. Steam serves trailers as DASH; they're saved at <=--max-height (default 720p, the
video pipeline's fetch_assets.py fetches full quality separately).

Each game gets one item, its first trailer (Steam's main one); a game with any mark already
isn't queued again. Marks are "yes", "no" or "ready". Marking a trailer "no" deletes its file (the mark stays); undoing that mark
downloads it again.

Files:
  data/trailers/index.json            appid -> trailer list from appdetails (cached; [] = none)
  data/trailers/reviews.json          appid -> {count, checked} from the review histogram
  data/trailers/<appid>/<movie>.mp4   the downloads (unmarked and "yes" trailers only)
  data/trailer_marks.json             appid -> {title, trailers: {movie_id: {name, mark, marked_at}}}
"""
import argparse
import csv
import json
import re
import threading
import time
import traceback
from datetime import date, datetime, timedelta
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from fetch_assets import fetch_dash, get
from find_new_releases import parse_release_date

REPO_ROOT = Path(__file__).resolve().parents[1]
CANDIDATES_PATH = REPO_ROOT / "data" / "candidates" / "format1.json"
LEDGER_PATH = REPO_ROOT / "data" / "ledger.csv"
TRAILERS_DIR = REPO_ROOT / "data" / "trailers"
INDEX_PATH = TRAILERS_DIR / "index.json"
REVIEWS_PATH = TRAILERS_DIR / "reviews.json"
MARKS_PATH = REPO_ROOT / "data" / "trailer_marks.json"
PAGE_PATH = Path(__file__).resolve().parent / "trailer_app.html"
MARKS_PAGE_PATH = Path(__file__).resolve().parent / "trailer_marks.html"
REVIEW_PAGE_PATH = Path(__file__).resolve().parent / "trailer_review.html"
MARK_VALUES = ("yes", "no", "ready")

MIN_AGE_DAYS = 7  # a game must have been out this long
APPDETAILS_DELAY_SECONDS = 1.5  # store rate limit (see SOURCING.md)

MAX_HEIGHT = 720  # set from --max-height

lock = threading.Lock()
status = {"downloader": "starting", "looker": ""}


def read_json(path, default):
    return json.loads(path.read_text(encoding="utf-8")) if path.exists() else default


def write_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    tmp.replace(path)


def covered_appids():
    """Games that already have a videos/ folder or a featured_date in the ledger."""
    covered = {p.name.split("-")[0] for p in (REPO_ROOT / "videos").iterdir() if p.is_dir()}
    if LEDGER_PATH.exists():
        with open(LEDGER_PATH, newline="", encoding="utf-8") as f:
            covered |= {r["steam_id"] for r in csv.DictReader(f) if r.get("featured_date")}
    return covered


def load_games(eligible_only=True):
    """Candidates old enough for triage, newest release first, each with "reviews": its review
    count, or None if it still needs a histogram check. eligible_only keeps reviews >= 1."""
    covered = covered_appids()
    cutoff = datetime.combine(date.today() - timedelta(days=MIN_AGE_DAYS), datetime.min.time())
    checked = read_json(REVIEWS_PATH, {})
    today = date.today().isoformat()
    games = []
    for c in read_json(CANDIDATES_PATH, []):
        released = parse_release_date(c.get("release_date", ""))
        if (c.get("full_price_usd") is None or c["full_price_usd"] > 5 or str(c["steam_id"]) in covered
                or not released or released > cutoff):
            continue
        r = checked.get(str(c["steam_id"]))
        if c.get("review_count"):
            reviews = c["review_count"]
        elif r and (r["count"] or r["checked"] == today):
            reviews = r["count"]
        else:
            reviews = None
        if eligible_only and not reviews:
            continue
        games.append({**c, "released": released, "reviews": reviews})
    games.sort(key=lambda c: c["released"], reverse=True)
    return games


def trailer_path(appid, movie_id):
    return TRAILERS_DIR / str(appid) / f"{movie_id}.mp4"


def download_trailer(appid, trailer):
    out = trailer_path(appid, trailer["id"])
    out.parent.mkdir(parents=True, exist_ok=True)
    part = out.with_name(out.stem + ".part.mp4")
    fetch_dash(trailer["mpd"], part, max_height=MAX_HEIGHT, quiet=True)
    part.replace(out)


def remove_trailer(appid, movie_id):
    path = trailer_path(appid, movie_id)
    path.unlink(missing_ok=True)
    if path.parent.exists() and not any(path.parent.iterdir()):
        path.parent.rmdir()


def purge_no_marks():
    """Delete the files of every trailer marked "no" (e.g. ones marked before this rule)."""
    for appid, game in read_json(MARKS_PATH, {}).items():
        for mid, t in game["trailers"].items():
            if t["mark"] == "no":
                remove_trailer(appid, mid)


def unmarked_trailers(games, index, marks):
    """Each looked-up, unmarked game's first trailer in watch order, as (game, trailer)."""
    return [(g, index[str(g["steam_id"])][0]) for g in games
            if index.get(str(g["steam_id"])) and not marks.get(str(g["steam_id"]), {}).get("trailers")]


def build_queue(games, index, marks):
    """Downloaded, unmarked trailers in watch order."""
    return [
        {
            "appid": str(g["steam_id"]),
            "trailer_id": str(t["id"]),
            "trailer_name": t.get("name"),
            "title": g["title"],
            "release_date": g.get("release_date"),
            "full_price_usd": g.get("full_price_usd"),
            "review_count": g["reviews"],
            "review_score_desc": g.get("review_score_desc"),
            "src": f"/trailers/{g['steam_id']}/{t['id']}.mp4",
        }
        for g, t in unmarked_trailers(games, index, marks)
        if trailer_path(g["steam_id"], t["id"]).exists()
    ]


def build_review_list(marks):
    """Downloaded "yes" trailers of games without a video yet, in no particular order."""
    covered = covered_appids()
    candidates = {str(c["steam_id"]): c for c in read_json(CANDIDATES_PATH, [])}
    checked = read_json(REVIEWS_PATH, {})
    items = []
    for appid, game in marks.items():
        if appid in covered:
            continue
        c = candidates.get(appid, {})
        for mid, t in game["trailers"].items():
            if t["mark"] == "yes" and trailer_path(appid, mid).exists():
                items.append({
                    "appid": appid,
                    "trailer_id": mid,
                    "trailer_name": t.get("name"),
                    "title": game["title"],
                    "release_date": c.get("release_date"),
                    "full_price_usd": c.get("full_price_usd"),
                    "review_count": c.get("review_count") or checked.get(appid, {}).get("count"),
                    "review_score_desc": c.get("review_score_desc"),
                    "src": f"/trailers/{appid}/{mid}.mp4",
                })
    return items


def fetch_trailer_list(appid):
    """appdetails movies -> [{id, name, mpd}]; [] when the game has none or the store has no record."""
    url = f"https://store.steampowered.com/api/appdetails?appids={appid}&filters=basic,movies"
    data = json.loads(get(url))
    time.sleep(APPDETAILS_DELAY_SECONDS)
    entry = data.get(str(appid)) or next(iter(data.values()), {})
    if not entry or not entry.get("success"):
        return []
    return [
        {"id": m["id"], "name": m.get("name"), "mpd": m["dash_h264"]}
        for m in entry["data"].get("movies", []) if m.get("dash_h264")
    ]


def fetch_review_count(appid):
    """Total reviews from the store's review histogram (appreviews is often blocked; this isn't)."""
    url = f"https://store.steampowered.com/appreviewhistogram/{appid}?l=english&review_score_preference=0"
    data = json.loads(get(url))
    time.sleep(APPDETAILS_DELAY_SECONDS)
    # A game with no reviews yet has no "rollups" key at all.
    return sum(r["recommendations_up"] + r["recommendations_down"] for r in data["results"].get("rollups", []))


def snapshot():
    with lock:
        return load_games(), read_json(INDEX_PATH, {}), read_json(MARKS_PATH, {})


def looker(ahead):
    """Check review counts and look up trailer lists, one store call at a time (its rate limit),
    until twice --ahead unmarked trailers are known, so the download workers never wait on it."""
    failed = set()  # appids that errored this run
    while True:
        games, index, marks = snapshot()
        if len(unmarked_trailers(games, index, marks)) >= 2 * ahead:
            status["looker"] = ""
            time.sleep(2)
            continue
        g = next((g for g in load_games(eligible_only=False) if str(g["steam_id"]) not in failed and (
            g["reviews"] is None or (g["reviews"] and str(g["steam_id"]) not in index))), None)
        if g is None:
            status["looker"] = ""
            time.sleep(10)
            continue
        appid = str(g["steam_id"])
        try:
            if g["reviews"] is None:
                status["looker"] = f"checking reviews: {g['title']}"
                count = fetch_review_count(appid)
                with lock:
                    checked = read_json(REVIEWS_PATH, {})
                    checked[appid] = {"count": count, "checked": date.today().isoformat()}
                    write_json(REVIEWS_PATH, checked)
            else:
                status["looker"] = f"finding trailers: {g['title']}"
                trailers = fetch_trailer_list(appid)
                with lock:
                    index = read_json(INDEX_PATH, {})
                    index[appid] = trailers
                    write_json(INDEX_PATH, index)
        except Exception as e:
            print(f"lookup failed, skipping {appid} {g['title']}: {e!r}")
            failed.add(appid)


downloading = set()  # (appid, movie_id) a worker has claimed
failed_downloads = set()


def download_worker(ahead):
    """Download the next unmarked trailer in watch order whenever fewer than --ahead are ready."""
    while True:
        games, index, marks = snapshot()
        todo = [(g, t) for g, t in unmarked_trailers(games, index, marks)
                if not trailer_path(g["steam_id"], t["id"]).exists()]
        ready = len(unmarked_trailers(games, index, marks)) - len(todo)
        with lock:
            status["downloader"] = f"{len(downloading)} downloading" if downloading else "idle"
            job = None
            if ready + len(downloading) < ahead:
                job = next(((g, t) for g, t in todo
                            if (str(g["steam_id"]), str(t["id"])) not in downloading | failed_downloads), None)
            if job:
                key = (str(job[0]["steam_id"]), str(job[1]["id"]))
                downloading.add(key)
        if not job:
            time.sleep(1)
            continue
        g, t = job
        try:
            download_trailer(g["steam_id"], t)
        except Exception as e:
            # One bad trailer shouldn't stop the queue: skip it until the app restarts.
            print(f"download failed, skipping {g['title']} ({t.get('name')}): {e!r}")
            traceback.print_exc()
            failed_downloads.add(key)
        finally:
            with lock:
                downloading.discard(key)


class Handler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass

    def send_json(self, data, code=200):
        body = json.dumps(data).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        pages = {"/": PAGE_PATH, "/marks": MARKS_PAGE_PATH, "/review": REVIEW_PAGE_PATH}
        if self.path in pages:
            body = pages[self.path].read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        elif self.path == "/api/queue":
            with lock:
                index = read_json(INDEX_PATH, {})
                marks = read_json(MARKS_PATH, {})
            queue = build_queue(load_games(), index, marks)
            counts = dict.fromkeys(MARK_VALUES, 0)
            for game in marks.values():
                for t in game["trailers"].values():
                    counts[t["mark"]] += 1
            self.send_json({"queue": queue[:20], "pending": len(queue), "marked": counts,
                            "downloader": " · ".join(filter(None, [status["downloader"], status["looker"]]))})
        elif self.path == "/api/review":
            with lock:
                marks = read_json(MARKS_PATH, {})
            self.send_json({"review": build_review_list(marks)})
        elif self.path == "/api/marks":
            with lock:
                marks = read_json(MARKS_PATH, {})
            items = [{"appid": appid, "trailer_id": mid, "title": game["title"], **t}
                     for appid, game in marks.items() for mid, t in game["trailers"].items()]
            items.sort(key=lambda t: t["marked_at"], reverse=True)
            self.send_json({"marks": items})
        elif m := re.fullmatch(r"/trailers/(\d+)/(\d+)\.mp4", self.path):
            self.send_video(trailer_path(*m.groups()))
        else:
            self.send_error(404)

    def send_video(self, path):
        """Serve with Range support; Safari won't play <video> without it."""
        if not path.exists():
            return self.send_error(404)
        size = path.stat().st_size
        start, end = 0, size - 1
        rng = re.fullmatch(r"bytes=(\d*)-(\d*)", self.headers.get("Range", ""))
        if rng:
            if rng.group(1):
                start = int(rng.group(1))
                end = int(rng.group(2)) if rng.group(2) else end
            else:
                start = size - int(rng.group(2))
            end = min(end, size - 1)
        self.send_response(206 if rng else 200)
        self.send_header("Content-Type", "video/mp4")
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Length", str(end - start + 1))
        if rng:
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.end_headers()
        with open(path, "rb") as f:
            f.seek(start)
            left = end - start + 1
            try:
                while left > 0:
                    chunk = f.read(min(left, 1 << 20))
                    if not chunk:
                        break
                    self.wfile.write(chunk)
                    left -= len(chunk)
            except (BrokenPipeError, ConnectionResetError):
                pass

    def do_POST(self):
        if self.path != "/api/mark":
            return self.send_error(404)
        req = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        appid, mid, mark = str(req["appid"]), str(req["trailer_id"]), req.get("mark")
        if mark not in (*MARK_VALUES, None):
            return self.send_json({"error": "mark must be yes, no, ready or null"}, 400)
        trailer = next((t for t in read_json(INDEX_PATH, {}).get(appid, []) if str(t["id"]) == mid), {})
        with lock:
            marks = read_json(MARKS_PATH, {})
            if mark is None:  # undo
                marks.get(appid, {}).get("trailers", {}).pop(mid, None)
                if appid in marks and not marks[appid]["trailers"]:
                    del marks[appid]
            else:
                game = marks.setdefault(appid, {"title": req.get("title"), "trailers": {}})
                game["trailers"][mid] = {"name": trailer.get("name"), "mark": mark,
                                         "marked_at": datetime.now().isoformat(timespec="seconds")}
            write_json(MARKS_PATH, marks)
        if mark == "no":
            remove_trailer(appid, mid)
        elif trailer and not trailer_path(appid, mid).exists():
            # an undone or flipped "no": the page shows it again once this returns
            download_trailer(appid, trailer)
        self.send_json({"ok": True})


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--port", type=int, default=8765)
    ap.add_argument("--ahead", type=int, default=40, help="unmarked trailers to keep downloaded ahead of you")
    ap.add_argument("--workers", type=int, default=4, help="trailers downloading at once")
    ap.add_argument("--max-height", type=int, default=720, help="download resolution cap (default 720)")
    a = ap.parse_args()
    global MAX_HEIGHT
    MAX_HEIGHT = a.max_height
    purge_no_marks()
    threading.Thread(target=looker, args=(a.ahead,), daemon=True).start()
    for _ in range(a.workers):
        threading.Thread(target=download_worker, args=(a.ahead,), daemon=True).start()
    print(f"Trailer triage on http://localhost:{a.port}  (Ctrl-C to stop)")
    ThreadingHTTPServer(("127.0.0.1", a.port), Handler).serve_forever()


if __name__ == "__main__":
    main()
