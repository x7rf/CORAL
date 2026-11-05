"""Verify that derived ownership cannot silently lose or rewrite SRS clauses."""
import csv
import hashlib
import re
from collections import Counter
from pathlib import Path

EXPECTED_SHA256 = "b1fb07aaa78f0fc602502ceb6f7af486ead8de1401feee3d1dacb44832d4dcc2"
ROOT = Path(__file__).resolve().parents[1]
MIXED_SCOPE_CLAUSES = {
    "COR-ADP-009": ("MVP SHALL demonstrate the extension contract", "A/P0; additional adapters F/P2", "P05"),
    "COR-APR-008": ("Supervised mode SHALL require implementation and deployment approval", "M/P0; automatic low-risk mode F/P2", "P04"),
    "COR-GOV-003": ("Cloud inference SHALL not be marketed as entirely private processing", "M/P0 cloud-inference claim; private connectors F/P2", "P13"),
    "COR-VIN-025": ("Basic MVP prioritization SHALL honestly report unavailable future inputs", "M/P1 basic-input honesty; advanced prioritization F/P2", "P08"),
}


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
    for requirement, (clause, scope, phase) in MIXED_SCOPE_CLAUSES.items():
        definition = next(
            line for line in source.decode().splitlines()
            if line.startswith(f"**{requirement}")
        )
        if clause not in definition or matrix[requirement][1:3] != [scope, phase]:
            raise ValueError(f"Current obligation was misclassified as future: {requirement}")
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
        if row["accountable_owner"] != "x7rf":
            raise ValueError(f"Unexpected requirement owner: {row['requirement']}")


if __name__ == "__main__":
    validate(ROOT)
    print("PASS: unchanged SRS; 273 unique traceability and ownership records")
