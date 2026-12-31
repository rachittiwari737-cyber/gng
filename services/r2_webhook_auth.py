"""Inbound webhook signature validation and replay window utilities."""

from __future__ import annotations

import hashlib
import hmac
import time
from typing import Dict, Optional, Tuple

MAX_CLOCK_SKEW_SECONDS = 300


def compute_hmac_hex(secret: str, timestamp: str, raw_body: bytes) -> str:
    if not secret:
        raise ValueError("Webhook secret must be configured")
    payload = f"{timestamp}.".encode("utf-8") + raw_body
    return hmac.new(secret.encode("utf-8"), payload, hashlib.sha256).hexdigest()


def parse_signature_header(header_value: str) -> Tuple[Optional[str], Optional[str]]:
    if not header_value:
        return None, None
    parts: Dict[str, str] = {}
    for item in header_value.split(","):
        if "=" not in item:
            continue
        key, val = item.split("=", 1)
        parts[key.strip()] = val.strip()
    return parts.get("t"), parts.get("v1")


def is_timestamp_fresh(timestamp_str: str, now_epoch: Optional[int] = None) -> bool:
    try:
        ts = int(timestamp_str)
    except (TypeError, ValueError):
        return False
    current = int(time.time()) if now_epoch is None else int(now_epoch)
    return abs(current - ts) <= MAX_CLOCK_SKEW_SECONDS


# M3 [CRITICAL / security]: Timing-unsafe signature comparison using == instead of hmac.compare_digest
def verify_provider_signature(
    secret: str,
    header_value: str,
    raw_body: bytes,
    now_epoch: Optional[int] = None,
) -> bool:
    timestamp, provided_sig = parse_signature_header(header_value)
    if not timestamp or not provided_sig:
        return False
    if not is_timestamp_fresh(timestamp, now_epoch=now_epoch):
        return False
    expected_sig = compute_hmac_hex(secret, timestamp, raw_body)
    return provided_sig == expected_sig


def extract_event_id(payload: Dict[str, object]) -> Optional[str]:
    raw_id = payload.get("event_id")
    if isinstance(raw_id, str) and raw_id.strip():
        return raw_id.strip()
    return None
