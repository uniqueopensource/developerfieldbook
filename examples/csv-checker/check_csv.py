"""Check a small inventory CSV. No third-party packages required."""

import argparse
import csv
from pathlib import Path
import re
import sys


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", type=Path, help="UTF-8 CSV file with product,quantity")
    args = parser.parse_args(argv)

    rows = 0
    total = 0
    errors = []
    try:
        with args.file.open(encoding="utf-8-sig", newline="") as source:
            reader = csv.reader(source, strict=True)
            if next(reader, None) != ["product", "quantity"]:
                print("Expected header: product,quantity", file=sys.stderr)
                return 1

            for fields in reader:
                rows += 1
                line = reader.line_num
                if len(fields) != 2:
                    errors.append(f"Line {line}: expected two fields")
                    continue
                product, quantity = (field.strip() for field in fields)
                if not product:
                    errors.append(f"Line {line}: product ID is empty")
                if not re.fullmatch(r"[0-9]{1,12}", quantity):
                    errors.append(f"Line {line}: quantity must be a whole number from 0 to 999999999999")
                else:
                    total += int(quantity)
    except (OSError, UnicodeError, csv.Error) as error:
        print(f"Could not read CSV: {error}", file=sys.stderr)
        return 1

    if not rows:
        errors.append("No data rows found")
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print(f"OK: {rows} rows, total quantity {total}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
