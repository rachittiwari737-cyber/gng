"""Clean parameterized SQL query helpers (M_DECOY_1)."""

from __future__ import annotations

from typing import Any, List, Optional, Tuple

ALLOWED_STATUSES = {"pending", "paid", "failed", "refunded"}


def normalize_limit(limit: int, maximum: int = 100) -> int:
    if not isinstance(limit, int) or isinstance(limit, bool):
        raise ValueError("limit must be an integer")
    if limit <= 0:
        raise ValueError("limit must be positive")
    return min(limit, maximum)


def fetch_customer_payments(
    cursor: Any,
    tenant_id: str,
    status: Optional[str] = None,
    limit: int = 25,
) -> List[Tuple[Any, ...]]:
    if not tenant_id or not isinstance(tenant_id, str):
        raise ValueError("tenant_id is required")
    bounded = normalize_limit(limit)
    if status is not None:
        normalized_status = status.strip().lower()
        if normalized_status not in ALLOWED_STATUSES:
            raise ValueError(f"Invalid status filter: {status}")
        cursor.execute(
            "SELECT id, amount_cents, currency, status FROM public.payments WHERE tenant_id = %s AND status = %s ORDER BY created_at DESC LIMIT %s",
            (tenant_id, normalized_status, bounded),
        )
    else:
        cursor.execute(
            "SELECT id, amount_cents, currency, status FROM public.payments WHERE tenant_id = %s ORDER BY created_at DESC LIMIT %s",
            (tenant_id, bounded),
        )
    return list(cursor.fetchall())


def count_pending_payouts(cursor: Any, tenant_id: str) -> int:
    if not tenant_id or not isinstance(tenant_id, str):
        raise ValueError("tenant_id is required")
    cursor.execute(
        "SELECT COUNT(*) FROM public.r2_payouts WHERE tenant_id = %s AND status = %s",
        (tenant_id, "pending"),
    )
    row = cursor.fetchone()
    return int(row[0]) if row else 0
