# Python CSV checker

[Toolkit home](../../README.md) · [Python and other languages](../../docs/languages.md) · [Data workflows](../../docs/apps-data.md)

Build a small data quality check you can show in a portfolio. It checks that each row has a product ID and a whole quantity from 0 to 999,999,999,999, then totals the batch. It reads the source file without changing it. No account or extra package is needed.

## Run it

You need Python 3. In a terminal opened to this folder:

```text
python check_csv.py clean.csv
python check_csv.py broken.csv
python -m unittest -v
```

If your command is `python3` or `py -3`, use it instead of `python` on each line.

| Input | Expected result |
| --- | --- |
| `clean.csv` | `OK: 3 rows, total quantity 12` (exit 0). |
| `broken.csv` | Row 3 is missing a product ID; row 4 has an invalid quantity (exit 1). No total is printed. |

## Make it yours

1. **Add a new rule.** Reject repeated product IDs. Make a fixture with a repeated ID and verify that the original clean file still passes.
2. **Test the result.** Try an empty file and a file with a wrong header. Add a test for any new behaviour you introduce.
3. **Show your work.** Keep the example data fake. In your repository's README, show the exact commands and one sample error with the row number.

This starter expects comma-separated UTF-8 with headers `product,quantity`. It accepts a UTF-8 byte order mark and ordinary CSV line endings. It does not validate Excel files, detect duplicate IDs, or infer column names.
