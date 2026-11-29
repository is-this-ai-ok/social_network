#!/usr/bin/env python3
"""Upload and schedule the Shorts in social_network/youtube/upload_schedule.csv via the YouTube Data API.

Standard library only (no google-api-python-client). Every run first lists the channel's own uploads
(including private and scheduled ones) and matches each CSV row to a video, by the row's youtube_id
if it has one, else by exact title. Matched rows are reported, never re-uploaded. Unmatched rows
with a future publish time are uploaded as private with publishAt set, so YouTube makes them public
at that time; the new video id is written back to the row's youtube_id column.

Without --upload it only prints the plan (nothing is uploaded or written).

Usage:
  python3 src/youtube_upload.py                 # plan: what's uploaded/scheduled, what would be uploaded
  python3 src/youtube_upload.py --upload        # upload every pending row
  python3 src/youtube_upload.py --upload --limit 2 --only 5369070

CSV columns (header names). Required: publish_date (YYYY-MM-DD), publish_time ("3:00 PM PT"), title,
file (repo-relative .mp4). Optional, empty = default:
  tags            comma-separated
  description     text; "\\n" becomes a newline
  category_id     YouTube category id (default 20, Gaming)
  made_for_kids   true/false (default false)
  default_language, default_audio_language   e.g. en
  notify_subscribers   true/false (default true)
  youtube_id      filled in by this script after upload
Other columns (e.g. format) are ignored. To send another field, add it to build_body().

Auth: the OAuth client JSON in secrets/ (any client_secret*.json). The first run opens a browser to
sign in to the channel's Google account and saves a refresh token to secrets/youtube_token.json. For
a "Web application" client, http://localhost:8080/ must be listed under its authorized redirect URIs.

Note: API projects that haven't passed YouTube's audit get every upload locked to private, which
also blocks scheduled publishing. If that happens, the plan shows the videos as private with no
publish time.
"""
import argparse
import base64
import csv
import hashlib
import http.server
import json
import secrets as pysecrets
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import webbrowser
from datetime import datetime, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

REPO_ROOT = Path(__file__).resolve().parents[1]
SCHEDULE = REPO_ROOT / "social_network" / "youtube" / "upload_schedule.csv"
SECRETS = REPO_ROOT / "secrets"
TOKEN_FILE = SECRETS / "youtube_token.json"

API = "https://www.googleapis.com/youtube/v3"
UPLOAD_API = "https://www.googleapis.com/upload/youtube/v3/videos"
# "youtube" covers both listing the channel's uploads and inserting videos.
SCOPE = "https://www.googleapis.com/auth/youtube"
REDIRECT_PORT = 8080
REDIRECT_URI = f"http://localhost:{REDIRECT_PORT}/"

PACIFIC = ZoneInfo("America/Los_Angeles")
TIMEZONES = {"PT": PACIFIC, "PST": PACIFIC, "PDT": PACIFIC, "ET": ZoneInfo("America/New_York"), "UTC": timezone.utc}
CHUNK = 8 * 1024 * 1024  # resumable upload chunk; must be a multiple of 256 KiB
MAX_RETRIES = 5
TITLE_MAX = 100
TAGS_MAX_CHARS = 500


# ---------- OAuth (installed-app loopback flow with PKCE) ----------

def load_client():
    found = sorted(SECRETS.glob("client_secret*.json"))
    if not found:
        raise SystemExit(f"no client_secret*.json in {SECRETS}")
    data = json.loads(found[0].read_text())
    return data.get("installed") or data["web"]


def post_form(url, fields):
    req = urllib.request.Request(url, data=urllib.parse.urlencode(fields).encode(), method="POST")
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        raise SystemExit(f"token request failed: {e.code} {e.read().decode(errors='replace')}")


def sign_in(client):
    verifier = pysecrets.token_urlsafe(64)
    challenge = base64.urlsafe_b64encode(hashlib.sha256(verifier.encode()).digest()).rstrip(b"=").decode()
    state = pysecrets.token_urlsafe(16)
    url = client["auth_uri"] + "?" + urllib.parse.urlencode({
        "client_id": client["client_id"], "redirect_uri": REDIRECT_URI, "response_type": "code",
        "scope": SCOPE, "access_type": "offline", "prompt": "consent", "state": state,
        "code_challenge": challenge, "code_challenge_method": "S256",
    })
    result = {}

    class Handler(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            q = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            if "code" not in q and "error" not in q:
                self.send_response(404)
                self.end_headers()
                return
            result.update({k: v[0] for k, v in q.items()})
            self.send_response(200)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.end_headers()
            self.wfile.write(b"Signed in. You can close this tab.")

        def log_message(self, *args):
            pass

    server = http.server.HTTPServer(("localhost", REDIRECT_PORT), Handler)
    print(f"Opening the browser to sign in. If it doesn't open, visit:\n{url}\n")
    webbrowser.open(url)
    while not result:
        server.handle_request()
    server.server_close()
    if "error" in result:
        raise SystemExit(f"sign-in failed: {result['error']}")
    if result.get("state") != state:
        raise SystemExit("sign-in failed: state mismatch")
    tok = post_form(client["token_uri"], {
        "code": result["code"], "client_id": client["client_id"], "client_secret": client["client_secret"],
        "redirect_uri": REDIRECT_URI, "grant_type": "authorization_code", "code_verifier": verifier,
    })
    save_token(tok)
    return tok


def save_token(tok):
    tok["expires_at"] = time.time() + tok.get("expires_in", 3600) - 60
    TOKEN_FILE.write_text(json.dumps(tok, indent=2))
    TOKEN_FILE.chmod(0o600)


class Auth:
    def __init__(self):
        self.client = load_client()
        self.tok = json.loads(TOKEN_FILE.read_text()) if TOKEN_FILE.exists() else sign_in(self.client)

    def header(self):
        if time.time() >= self.tok.get("expires_at", 0):
            refreshed = post_form(self.client["token_uri"], {
                "refresh_token": self.tok["refresh_token"], "client_id": self.client["client_id"],
                "client_secret": self.client["client_secret"], "grant_type": "refresh_token",
            })
            refreshed.setdefault("refresh_token", self.tok["refresh_token"])
            save_token(refreshed)
            self.tok = refreshed
        return {"Authorization": f"Bearer {self.tok['access_token']}"}


# ---------- API ----------

class ApiError(Exception):
    def __init__(self, code, body):
        super().__init__(f"{code} {body}")
        self.code, self.body = code, body

    @property
    def reasons(self):
        try:
            return {e.get("reason") for e in json.loads(self.body)["error"]["errors"]}
        except (ValueError, KeyError, TypeError):
            return set()


def api_get(auth, path, **params):
    req = urllib.request.Request(f"{API}/{path}?{urllib.parse.urlencode(params)}", headers=auth.header())
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        raise ApiError(e.code, e.read().decode(errors="replace"))


def video_info(auth, ids):
    """{video_id: {"title", "privacy", "publish_at"}} for the given ids that exist."""
    videos = {}
    for i in range(0, len(ids), 50):
        resp = api_get(auth, "videos", part="snippet,status", id=",".join(ids[i:i + 50]), maxResults=50)
        for v in resp.get("items", []):
            videos[v["id"]] = {"title": v["snippet"]["title"], "privacy": v["status"]["privacyStatus"],
                               "publish_at": v["status"].get("publishAt")}
    return videos


def channel_uploads(auth):
    """{video_id: {"title", "privacy", "publish_at"}} for every video on the signed-in channel.

    The uploads playlist lags a fresh upload by minutes, so a just-uploaded video can be missing here;
    main() looks up the CSV's youtube_ids directly before calling one missing.
    """
    ch = api_get(auth, "channels", part="contentDetails,snippet", mine="true")
    if not ch.get("items"):
        raise SystemExit("the signed-in account has no YouTube channel")
    print(f"Channel: {ch['items'][0]['snippet']['title']}")
    playlist = ch["items"][0]["contentDetails"]["relatedPlaylists"]["uploads"]
    ids, page = [], None
    while True:
        params = {"part": "contentDetails", "playlistId": playlist, "maxResults": 50}
        if page:
            params["pageToken"] = page
        resp = api_get(auth, "playlistItems", **params)
        ids += [it["contentDetails"]["videoId"] for it in resp.get("items", [])]
        page = resp.get("nextPageToken")
        if not page:
            break
    return video_info(auth, ids)


def upload(auth, path, body, notify):
    """Resumable upload; returns the new video's id."""
    size = path.stat().st_size
    params = urllib.parse.urlencode({"uploadType": "resumable", "part": "snippet,status",
                                     "notifySubscribers": "true" if notify else "false"})
    req = urllib.request.Request(f"{UPLOAD_API}?{params}", data=json.dumps(body).encode(), method="POST", headers={
        **auth.header(), "Content-Type": "application/json; charset=UTF-8",
        "X-Upload-Content-Length": str(size), "X-Upload-Content-Type": "video/mp4",
    })
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            session = r.headers["Location"]
    except urllib.error.HTTPError as e:
        raise ApiError(e.code, e.read().decode(errors="replace"))

    offset, retries = 0, 0
    with path.open("rb") as f:
        while True:
            f.seek(offset)
            chunk = f.read(CHUNK)
            end = offset + len(chunk) - 1
            req = urllib.request.Request(session, data=chunk, method="PUT", headers={
                **auth.header(), "Content-Length": str(len(chunk)), "Content-Range": f"bytes {offset}-{end}/{size}",
            })
            try:
                with urllib.request.urlopen(req, timeout=300) as r:
                    print()
                    return json.load(r)["id"]
            except urllib.error.HTTPError as e:
                if e.code == 308:  # chunk accepted, more to send
                    rng = e.headers.get("Range")  # "bytes=0-N"
                    offset = int(rng.split("-")[1]) + 1 if rng else 0
                    retries = 0
                    print(f"\r  {offset * 100 // size}%", end="", flush=True)
                    continue
                if e.code not in (500, 502, 503, 504):
                    raise ApiError(e.code, e.read().decode(errors="replace"))
            except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
                print(f"\n  network error: {e}")
            retries += 1
            if retries > MAX_RETRIES:
                raise SystemExit("upload failed after retries; rerun to try again")
            time.sleep(2 ** retries)
            offset = resume_offset(auth, session, size)


def resume_offset(auth, session, size):
    """Ask the upload session how many bytes it already has."""
    req = urllib.request.Request(session, data=b"", method="PUT",
                                 headers={**auth.header(), "Content-Range": f"bytes */{size}"})
    try:
        urllib.request.urlopen(req, timeout=60)
    except urllib.error.HTTPError as e:
        if e.code == 308:
            rng = e.headers.get("Range")
            return int(rng.split("-")[1]) + 1 if rng else 0
    return 0


# ---------- schedule ----------

def publish_at(row):
    """'2026-11-20' + '3:00 PM PT' -> aware datetime."""
    clock, _, zone = row["publish_time"].strip().rpartition(" ")
    if zone.upper() not in TIMEZONES:
        raise ValueError(f"unknown timezone {zone!r} in publish_time {row['publish_time']!r}")
    naive = datetime.strptime(f"{row['publish_date'].strip()} {clock}", "%Y-%m-%d %I:%M %p")
    return naive.replace(tzinfo=TIMEZONES[zone.upper()])


def truthy(value, default):
    value = (value or "").strip().lower()
    return default if not value else value in ("true", "yes", "1", "y")


def build_body(row, when):
    tags = [t.strip() for t in (row.get("tags") or "").split(",") if t.strip()]
    snippet = {
        "title": row["title"].strip(),
        "description": (row.get("description") or "").replace("\\n", "\n"),
        "tags": tags,
        "categoryId": (row.get("category_id") or "").strip() or "20",
    }
    for col, key in (("default_language", "defaultLanguage"), ("default_audio_language", "defaultAudioLanguage")):
        if (row.get(col) or "").strip():
            snippet[key] = row[col].strip()
    status = {
        "privacyStatus": "private",
        "publishAt": when.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "selfDeclaredMadeForKids": truthy(row.get("made_for_kids"), False),
    }
    return {"snippet": snippet, "status": status}


def problems(row, body):
    out = []
    title = body["snippet"]["title"]
    if len(title) > TITLE_MAX:
        out.append(f"title is {len(title)} chars (max {TITLE_MAX})")
    if "<" in title or ">" in title:
        out.append("title contains < or >")
    # YouTube counts a tag containing spaces as if it were quoted, plus a comma between tags.
    tag_chars = sum(len(t) + (2 if " " in t else 0) for t in body["snippet"]["tags"]) + max(len(body["snippet"]["tags"]) - 1, 0)
    if tag_chars > TAGS_MAX_CHARS:
        out.append(f"tags total {tag_chars} chars (max {TAGS_MAX_CHARS})")
    if not (REPO_ROOT / row["file"]).is_file():
        out.append(f"missing file {row['file']}")
    return out


def describe(video):
    if video["publish_at"] and video["privacy"] == "private":
        when = datetime.fromisoformat(video["publish_at"].replace("Z", "+00:00")).astimezone(PACIFIC)
        return f"scheduled {when:%Y-%m-%d %-I:%M %p} PT"
    return video["privacy"]


def write_schedule(fields, rows):
    tmp = SCHEDULE.with_suffix(".csv.tmp")
    with tmp.open("w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=fields, lineterminator="\n")
        w.writeheader()
        w.writerows(rows)
    tmp.replace(SCHEDULE)


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--upload", action="store_true", help="actually upload (default: only print the plan)")
    ap.add_argument("--limit", type=int, help="upload at most N videos this run")
    ap.add_argument("--only", nargs="+", metavar="APPID_OR_TITLE",
                    help="only rows whose file path or title contains one of these")
    args = ap.parse_args()

    with SCHEDULE.open(newline="") as f:
        reader = csv.DictReader(f)
        fields = list(reader.fieldnames)
        rows = [r for r in reader if any((v or "").strip() for v in r.values())]
    if "youtube_id" not in fields:
        fields.append("youtube_id")

    auth = Auth()
    videos = channel_uploads(auth)
    not_listed = [i for i in {(r.get("youtube_id") or "").strip() for r in rows} if i and i not in videos]
    videos.update(video_info(auth, not_listed))
    by_title = {}
    for vid, v in videos.items():
        by_title.setdefault(v["title"].strip().casefold(), []).append(vid)

    now = datetime.now(timezone.utc)
    uploaded = 0
    for row in rows:
        title = row["title"].strip()
        if args.only and not any(o.casefold() in (row["file"] + " " + title).casefold() for o in args.only):
            continue
        try:
            when = publish_at(row)
        except ValueError as e:
            print(f"!! {title}: {e}")
            continue
        label = f"{when:%Y-%m-%d} {title}"

        vid = (row.get("youtube_id") or "").strip()
        if vid and vid not in videos:
            print(f"!! {label}: youtube_id {vid} isn't on the channel (deleted?); clear it to re-upload")
            continue
        if not vid:
            matches = by_title.get(title.casefold(), [])
            if len(matches) > 1:
                print(f"!! {label}: {len(matches)} channel videos share this title ({', '.join(matches)}); set youtube_id")
                continue
            vid = matches[0] if matches else ""
            if vid and args.upload:
                row["youtube_id"] = vid
        if vid:
            v = videos[vid]
            note = ""
            if v["publish_at"] and abs(datetime.fromisoformat(v["publish_at"].replace("Z", "+00:00")) - when).total_seconds() > 60:
                note = "  (differs from the CSV time)"
            print(f"ok {label}: {describe(v)} [{vid}]{note}")
            continue

        if when <= now:
            print(f"-- {label}: not on the channel, and its publish time has passed; skipped")
            continue
        body = build_body(row, when)
        issues = problems(row, body)
        if issues:
            print(f"!! {label}: {'; '.join(issues)}")
            continue
        if not args.upload:
            print(f"=> {label}: would upload {row['file']}")
            continue
        if args.limit is not None and uploaded >= args.limit:
            print(f"=> {label}: pending (--limit reached)")
            continue

        print(f"=> {label}: uploading {row['file']}")
        try:
            new_id = upload(auth, REPO_ROOT / row["file"], body, truthy(row.get("notify_subscribers"), True))
        except ApiError as e:
            if e.reasons & {"quotaExceeded", "uploadLimitExceeded"}:
                print(f"!! stopping: {', '.join(sorted(e.reasons))}. Quota resets at midnight PT; rerun then.")
                break
            raise
        row["youtube_id"] = new_id
        write_schedule(fields, rows)  # after every upload, so an interrupted run never re-uploads
        uploaded += 1
        print(f"   uploaded https://youtu.be/{new_id}, publishes {when:%Y-%m-%d %-I:%M %p %Z}")

    if args.upload:
        write_schedule(fields, rows)


if __name__ == "__main__":
    try:
        main()
    except ApiError as e:
        sys.exit(f"YouTube API error {e}")
