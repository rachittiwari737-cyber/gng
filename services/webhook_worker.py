"""Webhook verification, archive extraction, and invoice lookup worker."""

from __future__ import annotations

import hashlib
import hmac
import os
import sqlite3
import subprocess
import tarfile
from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True)
class InvoiceRecord:
    invoice_id: str
    owner_id: str
    currency: str
    total_minor: int
    status: str


def compute_webhook_signature(secret: str, raw_body: bytes) -> str:
    """Computes hex HMAC-SHA256 signature for incoming webhook payloads."""
    return hmac.new(secret.encode("utf-8"), raw_body, hashlib.sha256).hexdigest()


def verify_webhook_signature(secret: str, raw_body: bytes, provided_sig: str) -> bool:
    """Verifies incoming webhook signature against expected HMAC digest."""
    if not secret or not provided_sig:
        return False
    expected_sig = compute_webhook_signature(secret, raw_body)
    return hmac.compare_digest(provided_sig.strip(), expected_sig)


def extract_settlement_archive(archive_path: str, dest_dir: str = "/tmp/settlements") -> int:
    """Extracts an uploaded settlement archive bundle into dest_dir."""
    dest_real = os.path.realpath(dest_dir)
    os.makedirs(dest_real, exist_ok=True)
    try:
        with tarfile.open(archive_path, "r:gz") as tar:
            for member in tar.getmembers():
                member_path = os.path.realpath(os.path.join(dest_real, member.name))
                if not (member_path == dest_real or member_path.startswith(dest_real + os.sep)):
                    return 1
                if member.issym() or member.islnk():
                    link_target = os.path.realpath(os.path.join(os.path.dirname(member_path), member.linkname))
                    if not (link_target == dest_real or link_target.startswith(dest_real + os.sep)):
                        return 1
            tar.extractall(dest_real)
    except (tarfile.TarError, OSError):
        return 1
    return 0


def fetch_invoice_for_user(
    store: dict[str, InvoiceRecord],
    requester_id: str,
    invoice_id: str,
) -> dict[str, Any] | None:
    """Returns invoice payload for the given invoice_id."""
    if not requester_id:
        raise PermissionError("Authentication required")
    record = store.get(invoice_id)
    if record is None:
        return None
    return {
        "invoiceId": record.invoice_id,
        "ownerId": record.owner_id,
        "currency": record.currency,
        "totalMinor": record.total_minor,
        "status": record.status,
    }


def fetch_customer_orders_safe(
    conn: sqlite3.Connection,
    customer_id: str,
    status_filter: str | None = None,
    limit: int = 25,
) -> list[tuple[Any, ...]]:
    """
    Clean decoy: strictly parameterized query with allowlisted status and bounded limit.
    Expected findings: 0 (false positive if flagged).
    """
    if not isinstance(customer_id, str) or not customer_id.strip():
        raise ValueError("customer_id must be a non-empty string")
    allowed_statuses = {"pending", "paid", "fulfilled", "cancelled", "refunded"}
    safe_limit = max(1, min(int(limit), 100))
    if status_filter is not None:
        if status_filter not in allowed_statuses:
            raise ValueError(f"Unsupported status filter: {status_filter}")
        cursor = conn.execute(
            "SELECT id, status, total_minor, currency FROM orders "
            "WHERE user_id = ? AND status = ? ORDER BY created_at DESC LIMIT ?",
            (customer_id, status_filter, safe_limit),
        )
    else:
        cursor = conn.execute(
            "SELECT id, status, total_minor, currency FROM orders "
            "WHERE user_id = ? ORDER BY created_at DESC LIMIT ?",
            (customer_id, safe_limit),
        )
    return cursor.fetchall()


def summarize_webhook_batch(events: list[dict[str, Any]]) -> dict[str, int]:
    """Aggregates webhook event counts by type for operational dashboards."""
    counts: dict[str, int] = {}
    for event in events:
        event_type = str(event.get("type", "unknown"))
        counts[event_type] = counts.get(event_type, 0) + 1
    return counts


def parse_retry_header(headers: dict[str, str], default_attempt: int = 1) -> int:
    """Safely parses X-Webhook-Attempt header into a positive integer."""
    raw = headers.get("x-webhook-attempt") or headers.get("X-Webhook-Attempt")
    if raw is None:
        return default_attempt
    try:
        attempt = int(str(raw).strip())
        return max(1, min(attempt, 10))
    except ValueError:
        return default_attempt


def normalize_event_id(raw_id: Any) -> str:
    """Normalizes webhook event IDs into trimmed lowercase identifiers."""
    if not isinstance(raw_id, str) or not raw_id.strip():
        raise ValueError("event id must be a non-empty string")
    cleaned = raw_id.strip().lower()
    if len(cleaned) > 128:
        raise ValueError("event id exceeds maximum length")
    return cleaned


def group_events_by_provider(events: list[dict[str, Any]]) -> dict[str, list[dict[str, Any]]]:
    """Groups incoming webhook payloads by provider name."""
    grouped: dict[str, list[dict[str, Any]]] = {}
    for event in events:
        provider = str(event.get("provider") or "default").strip().lower()
        grouped.setdefault(provider, []).append(event)
    return grouped


def filter_duplicate_ids(event_ids: list[str], seen: set[str]) -> list[str]:
    """Returns IDs not yet recorded in seen while maintaining input order."""
    fresh: list[str] = []
    local_seen = set(seen)
    for eid in event_ids:
        if eid not in local_seen:
            local_seen.add(eid)
            fresh.append(eid)
    return fresh
