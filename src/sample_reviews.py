"""Sample 10 random reviews from each data/reviews/<steam_id>.json file.

Prints per-game summary stats plus the sampled review text, with the game
title looked up from data/candidates/format1.json.
"""
import json
import random
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REVIEWS_DIR = ROOT / "data" / "reviews"
CANDIDATES_PATH = ROOT / "data" / "candidates" / "format1.json"

SAMPLE_SIZE = 10
SEED = 42


def load_titles():
    candidates = json.loads(CANDIDATES_PATH.read_text())
    return {str(c["steam_id"]): c for c in candidates}


def main():
    random.seed(SEED)
    titles = load_titles()

    for path in sorted(REVIEWS_DIR.glob("*.json")):
        steam_id = path.stem
        data = json.loads(path.read_text())
        reviews = data.get("reviews", [])
        sample = random.sample(reviews, min(SAMPLE_SIZE, len(reviews)))

        meta = titles.get(steam_id, {})
        title = meta.get("title", "UNKNOWN")
        price = meta.get("full_price_usd")

        print("=" * 100)
        print(f"{title} (steam_id={steam_id}, price=${price})")
        print(
            f"total_reviews={data.get('total_reviews')} "
            f"positive={data.get('total_positive')} "
            f"negative={data.get('total_negative')} "
            f"desc={data.get('review_score_desc')}"
        )
        print("-" * 100)
        for r in sample:
            up = "UP" if r.get("voted_up") else "DOWN"
            playtime = r.get("playtime_forever_minutes")
            text = (r.get("text") or "").replace("\n", " ").strip()
            if len(text) > 300:
                text = text[:300] + "..."
            print(f"[{up}] playtime={playtime}min: {text}")
        print()


if __name__ == "__main__":
    main()
