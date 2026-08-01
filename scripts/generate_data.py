#!/usr/bin/env python3
"""Convert the source Car Parts.xlsx (via the sibling scraper project's
already-solved ingest/dedupe logic) into src/data/categories.json and
src/data/products.json for the Next.js storefront demo.

The raw "Car Name" column is messy — some rows have engine codes leaking
into it (e.g. "1GD-FTV"), and multi-model cells use inconsistent
separators (commas, slashes, parentheses). This script normalizes that
into a clean, canonical category list rather than reproducing the mess;
anything it can't confidently map falls into an "Other Parts" bucket.
"""

import json
import re
import sys
from pathlib import Path

SCRAPER_SRC = Path.home() / "Desktop" / "CAR's" / "src"
XLSX_PATH = Path.home() / "Desktop" / "CAR's" / "Car Parts.xlsx"
OUT_DIR = Path(__file__).resolve().parent.parent / "src" / "data"

sys.path.insert(0, str(SCRAPER_SRC))
from carparts.ingest import load_parts  # noqa: E402

# canonical slug -> (English label, Arabic label). Order matters: more
# specific names (checked first) must appear before generic ones so e.g.
# "Land Cruiser Prado" matches before the bare "Land Cruiser" fallback.
CANONICAL_MODELS = [
    ("land-cruiser-prado", "Land Cruiser Prado", "لاند كروزر برادو", ["land cruiser prado", "prado"]),
    ("lexus-gx460", "Lexus GX460", "لكزس GX460", ["lexus gx460", "gx460"]),
    ("lexus-lx570", "Lexus LX570", "لكزس LX570", ["lexus lx570", "lx570"]),
    ("land-cruiser", "Land Cruiser", "لاند كروزر", ["land cruiser"]),
    ("hilux", "Hilux", "هايلوكس", ["hilux"]),
    ("fortuner", "Fortuner", "فورتشنر", ["fortuner"]),
    ("hiace", "Hiace", "هايس", ["hiace"]),
    ("coaster", "Coaster", "كوستر", ["coaster"]),
    ("sequoia", "Sequoia", "سيكويا", ["sequoia"]),
    ("sienta", "Sienta", "سيينتا", ["sienta"]),
    ("tundra", "Tundra", "تندرا", ["tundra"]),
    ("rav4", "RAV4", "راف 4", ["rav4"]),
    ("camry", "Camry", "كامري", ["camry"]),
    ("corolla", "Corolla", "كورولا", ["corolla"]),
    ("scion-tc", "Scion tC", "سايون تي سي", ["scion tc", "scion"]),
]

JUNK_PATTERN = re.compile(
    r"multiple|vehicles|petrol models|diesel models?|^\d[a-z]{1,3}-?[a-z]{1,4}$",
    re.IGNORECASE,
)


def normalize_categories(raw_cars: list[str]) -> list[str]:
    """Raw ['Hilux/Fortuner', 'Toyota Camry, Toyota RAV4'] -> canonical
    slugs ['hilux', 'fortuner', 'camry', 'rav4'], deduped, junk dropped."""
    slugs: list[str] = []
    for raw in raw_cars:
        cleaned = re.sub(r"\([^)]*\)", "", raw)  # drop "(2015–Present)" etc.
        for fragment in re.split(r"[,/]", cleaned):
            frag = fragment.strip()
            if not frag or JUNK_PATTERN.search(frag):
                continue
            frag_lower = re.sub(r"^toyota\s+", "", frag.lower()).strip()
            for slug, _en, _ar, keywords in CANONICAL_MODELS:
                if any(kw in frag_lower for kw in keywords):
                    if slug not in slugs:
                        slugs.append(slug)
                    break
    return slugs


def main():
    parts, conflicts = load_parts(str(XLSX_PATH))
    print(f"Loaded {len(parts)} deduped parts ({len(conflicts)} had price conflicts)")

    used_slugs: set[str] = set()
    products = []
    for part in parts:
        category_slugs = normalize_categories(part.cars) or ["other"]
        used_slugs.update(category_slugs)

        products.append({
            "slug": part.part_number.lower().replace(" ", ""),
            "partNumber": part.part_number,
            "nameEn": part.name or part.part_number,
            "nameAr": part.arabic_name or part.name or part.part_number,
            "categories": category_slugs,
            "fits": part.cars,
            "years": part.years,
            "engines": part.engines,
            "materials": part.materials,
            "quantity": part.quantity,
            "priceSar": part.local_price,
            # demo-only "was" price for the strikethrough discount UI —
            # not real business data, just staging for the visual pattern
            "compareAtPriceSar": (
                round(part.local_price * 1.15, 2) if part.local_price else None
            ),
            "imageUrl": None,
        })

    categories = [
        {"slug": slug, "nameEn": en, "nameAr": ar}
        for slug, en, ar, _kw in CANONICAL_MODELS
        if slug in used_slugs
    ]
    if "other" in used_slugs:
        categories.append({"slug": "other", "nameEn": "Other Parts", "nameAr": "قطع أخرى"})

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "categories.json").write_text(
        json.dumps(categories, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    (OUT_DIR / "products.json").write_text(
        json.dumps(products, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(f"Wrote {len(categories)} categories, {len(products)} products to {OUT_DIR}")

    uncategorized = [p["partNumber"] for p in products if p["categories"] == ["other"]]
    if uncategorized:
        print(f"\n{len(uncategorized)} part(s) fell into 'Other' (source Car Name field "
              f"didn't match a known model): {uncategorized}")


if __name__ == "__main__":
    main()
