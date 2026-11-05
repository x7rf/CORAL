import csv
import shutil
import tempfile
import unittest
from pathlib import Path

from validate_baseline import ROOT, validate


class BaselineGuardTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.docs = self.root / "docs/requirements"
        shutil.copytree(ROOT / "docs/requirements", self.docs)

    def change_owner_rows(self, change):
        path = self.docs / "OWNERSHIP.csv"
        with path.open(newline="") as handle:
            reader = csv.DictReader(handle)
            columns, rows = reader.fieldnames, list(reader)
        change(rows)
        with path.open("w", newline="") as handle:
            writer = csv.DictWriter(handle, columns)
            writer.writeheader()
            writer.writerows(rows)

    def test_current_baseline_is_consistent(self):
        validate(self.root)

    def test_srs_byte_change_is_rejected(self):
        with (self.docs / "Coral-SRS-v1.0.md").open("ab") as handle:
            handle.write(b"\n")
        with self.assertRaisesRegex(ValueError, "baseline bytes"):
            validate(self.root)

    def test_duplicate_cannot_hide_missing_requirement(self):
        self.change_owner_rows(lambda rows: rows.__setitem__(0, rows[1].copy()))
        with self.assertRaisesRegex(ValueError, "exactly once"):
            validate(self.root)

    def test_unassigned_owner_is_rejected(self):
        self.change_owner_rows(lambda rows: rows[0].update(accountable_owner=" "))
        with self.assertRaisesRegex(ValueError, "Missing ownership"):
            validate(self.root)

    def test_scope_drift_is_rejected(self):
        self.change_owner_rows(lambda rows: rows[0].update(srs_scope="F/P2"))
        with self.assertRaisesRegex(ValueError, "Scope/phase drift"):
            validate(self.root)

    def test_coordinated_future_relabel_cannot_hide_current_approval_gate(self):
        trace = self.docs / "TRACEABILITY.md"
        original = trace.read_text()
        line = next(line for line in original.splitlines() if line.startswith("| COR-APR-008 |"))
        trace.write_text(original.replace(line, line.replace("M/P0; automatic low-risk mode F/P2", "F/P2")))
        self.change_owner_rows(lambda rows: next(row for row in rows if row["requirement"] == "COR-APR-008").update(srs_scope="F/P2"))
        with self.assertRaisesRegex(ValueError, "misclassified as future"):
            validate(self.root)


if __name__ == "__main__":
    unittest.main()
