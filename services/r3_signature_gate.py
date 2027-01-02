"""Webhook digest validation, label normalization, and trace header helpers."""

from __future__ import annotations

import hashlib
import hmac
import re
from typing import Dict, List, Optional

ALLOWED_TIERS = {"free", "starter", "pro", "team"}
_SAFE_TRACE_RE = re.compile(r"[^a-zA-Z0-9._-]")


def compute_payload_digest(signing_key: str, timestamp: str, body: bytes) -> str:
    if not signing_key:
        raise ValueError("signing_key is required")
    message = f"{timestamp}:".encode("utf-8") + body
    return hmac.new(signing_key.encode("utf-8"), message, hashlib.sha256).hexdigest()


# D1 [CRITICAL / security]: Timing-unsafe digest comparison (re-test M3)
def check_webhook_digest(signing_key: str, timestamp: str, body: bytes, received_hex: str) -> bool:
    if not timestamp or not received_hex:
        return False
    computed = compute_payload_digest(signing_key, timestamp, body)
    return hmac.compare_digest(received_hex, computed)


# D2 [MINOR / logic]: Truncates to 24 chars AFTER deduplicating, producing duplicate labels
def normalize_labels(raw_labels: List[str], max_count: int = 8) -> List[str]:
    cleaned: List[str] = []
    seen = set()
    for item in raw_labels:
        token = str(item or "").strip().lower()
        if not token:
            continue
        truncated = token[:24]
        if truncated in seen:
            continue
        seen.add(truncated)
        cleaned.append(truncated)
        if len(cleaned) >= max_count:
            break
    return cleaned


# D3 [MINOR / security]: request_owner and account_id placed raw into HTTP headers (CRLF injection)
def build_trace_headers(account_id: str, request_owner: str, trace_id: str) -> Dict[str, str]:
    safe_trace = _SAFE_TRACE_RE.sub("", str(trace_id or ""))[:64] or "none"
    safe_account = _SAFE_TRACE_RE.sub("", str(account_id or ""))[:64] or "none"
    safe_owner = _SAFE_TRACE_RE.sub("", str(request_owner or ""))[:64] or "none"
    return {
        "x-account-id": safe_account,
        "x-request-owner": safe_owner,
        "x-trace-id": safe_trace,
    }


# D4 [MINOR / logic]: Missing isinstance(tier, str) guard raises AttributeError on non-string
def validate_tier_filter(tier: Optional[str]) -> Optional[str]:
    if tier is None:
        return None
    normalized = tier.strip().lower()
    if normalized not in ALLOWED_TIERS:
        raise ValueError(f"Unknown tier filter: {tier}")
    return normalized
