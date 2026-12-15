import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


FOLDER = Path(__file__).resolve().parent


class CheckerTests(unittest.TestCase):
    def run_checker(self, path):
        return subprocess.run(
            [sys.executable, str(FOLDER / "check_csv.py"), str(path)],
            capture_output=True,
            text=True,
            check=False,
        )

    def test_clean_batch(self):
        result = self.run_checker(FOLDER / "clean.csv")
        self.assertEqual(result.returncode, 0)
        self.assertEqual(result.stdout.strip(), "OK: 3 rows, total quantity 12")

    def test_broken_batch(self):
        result = self.run_checker(FOLDER / "broken.csv")
        self.assertEqual(result.returncode, 1)
        self.assertEqual(result.stdout, "")
        self.assertIn("Line 3: product ID is empty", result.stderr)
        self.assertIn("Line 4: quantity must be a whole number", result.stderr)

    def test_bad_header(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "input.csv"
            path.write_text("id,count\nA-101,2\n", encoding="utf-8")
            result = self.run_checker(path)
        self.assertEqual(result.returncode, 1)
        self.assertIn("Expected header", result.stderr)

    def test_missing_input(self):
        with tempfile.TemporaryDirectory() as folder:
            result = self.run_checker(Path(folder) / "missing.csv")
        self.assertEqual(result.returncode, 1)
        self.assertIn("Could not read CSV", result.stderr)

    def test_bom_and_zero_quantity(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "input.csv"
            path.write_text("product,quantity\nA-101,0\n", encoding="utf-8-sig")
            result = self.run_checker(path)
        self.assertEqual(result.returncode, 0)
        self.assertIn("total quantity 0", result.stdout)


if __name__ == "__main__":
    unittest.main()
