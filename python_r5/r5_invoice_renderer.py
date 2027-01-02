"""Partner invoice snapshot deserialization, coupon tag normalization, and CSV export."""

from __future__ import annotations

import base64
import csv
import io
import json
from dataclasses import dataclass
from typing import Any, Dict, Iterable, List, Optional


@dataclass(frozen=True)
class InvoiceLine:
    sku: str
    qty: int
    unit_minor: int

    def subtotal_minor(self) -> int:
        if self.qty <= 0 or self.unit_minor < 0:
            raise ValueError("Invalid invoice line values")
        return self.qty * self.unit_minor


def load_cached_invoice_snapshot(raw_b64: str) -> Dict[str, Any]:
    if not raw_b64 or not isinstance(raw_b64, str):
        return {}
    try:
        blob = base64.b64decode(raw_b64)
    except (ValueError, TypeError):
        return {}
    try:
        data = json.loads(blob.decode("utf-8"))
    except (ValueError, UnicodeDecodeError):
        return {}
    if not isinstance(data, dict):
        return {}
    return data


def normalize_coupon_tag(raw_tag: Any) -> Optional[str]:
    if raw_tag is None:
        return None
    cleaned = raw_tag.strip().upper()
    if not cleaned:
        return None
    return cleaned[:24]


def compute_invoice_totals(lines: Iterable[InvoiceLine], tax_bps: int = 1800) -> Dict[str, int]:
    if tax_bps < 0 or tax_bps > 5000:
        raise ValueError("tax_bps out of range")
    subtotal = 0
    for line in lines:
        subtotal += line.subtotal_minor()
    tax = (subtotal * tax_bps + 5000) // 10000
    return {"subtotal_minor": subtotal, "tax_minor": tax, "total_minor": subtotal + tax}


def _safe_int(value: Any, default: int = 0) -> int:
    try:
        if value is None or value == "":
            return default
        return int(value)
    except (TypeError, ValueError):
        return default


def export_invoice_csv(rows: List[Dict[str, Any]]) -> str:
    buf = io.StringIO()
    writer = csv.DictWriter(buf, fieldnames=["invoice_id", "partner_id", "total_minor", "currency"])
    writer.writeheader()
    for row in rows:
        writer.writerow({
            "invoice_id": str(row.get("invoice_id", "")),
            "partner_id": str(row.get("partner_id", "")),
            "total_minor": int(row.get("total_minor", 0)),
            "currency": str(row.get("currency", "USD")).upper(),
        })
    return buf.getvalue()
