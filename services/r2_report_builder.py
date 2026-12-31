"""Monthly billing report aggregation helpers."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Any, Dict, List


@dataclass
class InvoiceRecord:
    invoice_id: str
    customer_id: str
    currency: str
    status: str


def validate_currency_code(currency: str) -> str:
    code = str(currency or "").strip().upper()
    if len(code) != 3 or not code.isalpha():
        raise ValueError(f"Invalid ISO currency code: {currency}")
    return code


def group_totals_by_currency(rows: List[Dict[str, Any]]) -> Dict[str, int]:
    totals: Dict[str, int] = {}
    for row in rows:
        code = validate_currency_code(str(row.get("currency", "USD")))
        amount = int(row.get("total_cents", 0))
        totals[code] = totals.get(code, 0) + amount
    return totals


# M7 [MINOR-MAJOR / performance]: N+1 database query executed per invoice inside loop
def load_invoices_with_lines(cursor: Any, tenant_id: str) -> List[Dict[str, Any]]:
    cursor.execute(
        "SELECT id, customer_id, currency, status FROM public.r2_invoices WHERE tenant_id = %s ORDER BY created_at DESC LIMIT 200",
        (tenant_id,),
    )
    invoices = cursor.fetchall()
    assembled: List[Dict[str, Any]] = []
    for inv in invoices:
        inv_id = inv["id"] if isinstance(inv, dict) else inv[0]
        cursor.execute(
            "SELECT sku, quantity, unit_price_cents FROM public.r2_invoice_lines WHERE invoice_id = %s",
            (inv_id,),
        )
        lines = cursor.fetchall()
        assembled.append({"invoice": inv, "lines": lines})
    return assembled


def compute_net_margin_cents(gross_cents: int, refunds_cents: int, fees_cents: int) -> int:
    if gross_cents < 0 or refunds_cents < 0 or fees_cents < 0:
        raise ValueError("Monetary values must be non-negative")
    return gross_cents - refunds_cents - fees_cents
