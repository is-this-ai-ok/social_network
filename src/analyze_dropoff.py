#!/usr/bin/env python3
"""Turn analysis/monthly_players.csv into a post-launch drop-off curve.

Each game is indexed to its launch high: the larger of its month-0 and month-1
average concurrent players (month 0 is often a partial month). The core cohort
is games that launched on Steam day one -- games that arrived on Steam years
later (Apex, Destiny 2, ...) grow as players migrate from other launchers, which
is a different curve, so they're shown but kept out of the median.

Usage: python3 analyze_dropoff.py
Output: analysis/retention.csv, analysis/dropoff.html
"""
import csv
import json
import statistics
from collections import defaultdict
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
ANALYSIS_DIR = REPO_ROOT / "analysis"
MAX_MONTH = 24


def quartiles(values):
    if len(values) < 4:
        return None, None
    q = statistics.quantiles(values, n=4, method="inclusive")
    return q[0], q[2]


def main():
    games = {g["name"]: g for g in csv.DictReader((ANALYSIS_DIR / "games.csv").open())}
    series = defaultdict(dict)
    for r in csv.DictReader((ANALYSIS_DIR / "monthly_players.csv").open()):
        series[r["name"]][int(r["months_since_launch"])] = float(r["avg_players"])

    retention = {}
    for name, months in series.items():
        base = max(months.get(0, 0), months.get(1, 0))
        retention[name] = {
            "core": games[name]["on_steam_at_launch"] == "yes",
            "base": base,
            "notes": games[name]["notes"],
            "points": {m: v / base for m, v in sorted(months.items()) if 0 <= m <= MAX_MONTH},
        }

    curve = []
    for m in range(MAX_MONTH + 1):
        vals = [g["points"][m] for g in retention.values() if g["core"] and m in g["points"]]
        q1, q3 = quartiles(vals)
        curve.append({"month": m, "n": len(vals), "median": statistics.median(vals), "q1": q1, "q3": q3})

    with (ANALYSIS_DIR / "retention.csv").open("w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["name", "core_cohort", "launch_high_avg_players", "months_since_launch", "pct_of_launch_high"])
        for name, g in retention.items():
            for m, v in g["points"].items():
                w.writerow([name, g["core"], round(g["base"]), m, round(v * 100, 1)])
        for c in curve:
            w.writerow(["MEDIAN (core cohort)", True, "", c["month"], round(c["median"] * 100, 1)])

    payload = {
        "games": [{"name": n, **{k: g[k] for k in ("core", "base", "notes")},
                   "points": [[m, v] for m, v in g["points"].items()]} for n, g in retention.items()],
        "curve": curve,
    }
    template = (ANALYSIS_DIR / "dropoff_template.html").read_text(encoding="utf-8")
    (ANALYSIS_DIR / "dropoff.html").write_text(
        template.replace("/*DATA*/null", json.dumps(payload)), encoding="utf-8")

    print(f"{'month':>5} {'n':>3} {'median':>7} {'q1':>6} {'q3':>6}")
    for c in curve:
        fmt = lambda v: f"{v*100:5.0f}%" if v is not None else "     -"
        print(f"{c['month']:5} {c['n']:3} {fmt(c['median']):>7} {fmt(c['q1'])} {fmt(c['q3'])}")


if __name__ == "__main__":
    main()
