"""Flag intake issues in a private Netlify export. Print only row numbers and flags."""

import csv
import json
import re
import sys
from pathlib import Path
from urllib.parse import urlsplit


def valid_url(value):
    try:
        url = urlsplit(value)
        return (
            url.scheme in {"http", "https"} and bool(url.hostname)
            and url.username is None and url.password is None
            and len(value) <= 1500 and not any(char.isspace() for char in value)
        )
    except ValueError:
        return False


def main():
    if len(sys.argv) != 2:
        raise ValueError("Pass one private CSV or JSON export outside the checkout.")
    path = Path(sys.argv[1]).resolve()
    if path.is_relative_to(Path(__file__).resolve().parents[1]):
        raise ValueError("Keep private exports outside the checkout.")
    with path.open(encoding="utf-8-sig", newline="") as source:
        if path.suffix.lower() == ".csv":
            rows = list(csv.DictReader(source))
        elif path.suffix.lower() == ".json":
            rows = json.load(source)
        else:
            raise ValueError("Use a CSV or JSON export.")
    if not isinstance(rows, list) or not all(isinstance(row, dict) for row in rows):
        raise ValueError("Expected submission records.")
    records = [row.get("data", row) for row in rows]
    if not all(isinstance(row, dict) for row in records):
        raise ValueError("Expected submission fields.")
    seen = set()
    limits = {"subject": 120, "description": 3000, "material": 12000, "credit": 80, "sources": 1500}
    for index, row in enumerate(records, 1):
        fields = {name: str(row.get(name) or "") for name in limits}
        flags = []
        for name, maximum in limits.items():
            value = fields[name]
            if name != "sources" and not value.strip():
                flags.append(f"missing:{name}")
            if len(value.encode("utf-16-le")) // 2 > maximum:
                flags.append(f"too-long:{name}")
        sources = fields["sources"].split()
        material = fields["material"].strip()
        if re.fullmatch(r"\S+://\S+", material):
            sources.append(material)
        if any(not valid_url(source) for source in sources):
            flags.append("malformed-source")
        key = tuple(" ".join(fields[name].casefold().split()) for name in ("subject", "description", "material"))
        if key in seen:
            flags.append("possible-duplicate")
        seen.add(key)
        if row.get("review-consent") != "yes":
            flags.append("missing-review-consent")
        if row.get("publication-consent") != "yes":
            flags.append("private-only")
        print(f"Row {index}: {', '.join(flags) if flags else 'no mechanical flags'}")
    print(f"{len(records)} rows. Editorial review is still required.")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, UnicodeError, csv.Error):
        sys.exit("Could not read a private CSV or JSON export outside the checkout.")
