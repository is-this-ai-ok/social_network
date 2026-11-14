#!/usr/bin/env python3
"""Web search through DuckDuckGo's HTML endpoint (the only search engine on the allowlist).

Usage: python3 src/ddg_search.py "query" ["query" ...]
Prints title, URL and snippet for each result. GET requests get a bot challenge, so this POSTs the
form the way the page does, one query at a time with a pause in between.
Results only: the pages behind them are fetchable only if their domain is allowlisted too.
"""
import html
import re
import sys
import time
import urllib.parse
import urllib.request

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15"
DELAY = 3
RESULT_RE = re.compile(r'class="result__a" href="([^"]+)"[^>]*>(.*?)</a>.*?class="result__snippet"[^>]*>(.*?)</a>', re.S)


def clean(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s)).strip()


def search(query):
    req = urllib.request.Request("https://html.duckduckgo.com/html/", data=urllib.parse.urlencode({"q": query}).encode(),
                                 headers={"User-Agent": UA})
    page = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "ignore")
    results = []
    for url, title, snippet in RESULT_RE.findall(page):
        url = html.unescape(url)
        if "uddg=" in url:  # DuckDuckGo's redirect wrapper
            url = urllib.parse.parse_qs(urllib.parse.urlparse(url).query)["uddg"][0]
        results.append((clean(title), url, clean(snippet)))
    return results


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    for i, q in enumerate(sys.argv[1:]):
        if i:
            time.sleep(DELAY)
        print(f"### {q}")
        for title, url, snippet in search(q):
            print(f"- {title}\n  {url}\n  {snippet}")
        print(flush=True)


if __name__ == "__main__":
    main()
