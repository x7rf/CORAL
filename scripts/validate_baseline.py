"""Verify that derived ownership cannot silently lose or rewrite SRS clauses."""
import csv
import hashlib
import re
from collections import Counter
from pathlib import Path

EXPECTED_SHA256 = "b1fb07aaa78f0fc602502ceb6f7af486ead8de1401feee3d1dacb44832d4dcc2"
ROOT = Path(__file__).resolve().parents[1]


def validate(root: Path) -> None:
    requirements = root / "docs/requirements"
    source = (requirements / "Coral-SRS-v1.0.md").read_bytes()
    if hashlib.sha256(source).hexdigest() != EXPECTED_SHA256:
        raise ValueError("SRS baseline bytes changed; an explicit requirements review is required")
    ids = re.findall(r"^\*\*(COR-[A-Z]+-\d{3})\b", source.decode(), re.M)
    ids += re.findall(r"^\| (COR-PERF-\d{3}) \|", source.decode(), re.M)
    if len(ids) != 273 or len(set(ids)) != 273:
        raise ValueError("Expected 273 unique SRS definitions")
    matrix = {}
    for line in (requirements / "TRACEABILITY.md").read_text().splitlines():
        if line.startswith("| COR-"):
            fields = [part.strip() for part in line.split("|")[1:-1]]
            if fields[0] in matrix:
                raise ValueError("Duplicate traceability requirement")
            matrix[fields[0]] = fields
    if set(matrix) != set(ids):
        raise ValueError("Traceability must cover the exact SRS requirement set")
    with (requirements / "OWNERSHIP.csv").open(newline="") as handle:
        rows = list(csv.DictReader(handle))
    counts = Counter(row["requirement"] for row in rows)
    if set(counts) != set(ids) or any(count != 1 for count in counts.values()):
        raise ValueError("Ownership must contain each SRS requirement exactly once")
    for row in rows:
        original = matrix[row["requirement"]]
        if (row["srs_scope"], row["primary_phase"]) != (original[1], original[2]):
            raise ValueError(f"Scope/phase drift: {row['requirement']}")
        if not all(row[key].strip() for key in ("accountable_owner", "disposition", "acceptance_status")):
            raise ValueError(f"Missing ownership/disposition: {row['requirement']}")


if __name__ == "__main__":
    validate(ROOT)
    print("PASS: unchanged SRS; 273 unique traceability and ownership records")
