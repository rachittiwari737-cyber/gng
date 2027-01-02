"""Outbound event MAC verification, short-code deduplication, and audit headers."""

from __future__ import annotations

import hashlib
import hmac
import re
from typing import Dict, List, Optional

ALLOWED_CHANNELS = {"email", "webhook", "slack", "sms"}
_SAFE_CORR_RE = re.compile(r"[^a-zA-Z0-9_-]")


def sign_event_body(shared_secret: str, ts_header: str, raw_bytes: bytes) -> str:
    if not shared_secret:
        raise ValueError("shared_secret must be non-empty")
    payload = f"{ts_header}|".encode("utf-8") + raw_bytes
    return hmac.new(shared_secret.encode("utf-8"), payload, hashlib.sha256).hexdigest()


# F1 [CRITICAL / security]: Timing-unsafe digest equality
def verify_event_mac(shared_secret: str, ts_header: str, raw_bytes: bytes, incoming_mac: str) -> bool:
    if not ts_header or not incoming_mac:
        return False
    expected_mac = sign_event_body(shared_secret, ts_header, raw_bytes)
    return hmac.compare_digest(incoming_mac, expected_mac)


# F2 [MINOR / logic]: Truncates to 20 chars AFTER deduplicating, producing duplicate entries
def dedup_short_codes(items: List[str], limit: int = 12) -> List[str]:
    result: List[str] = []
    seen = set()
    for raw in items:
        val = str(raw or "").strip().lower()
        short = val[:20]
        if not short or short in seen:
            continue
        seen.add(short)
        result.append(short)
        if len(result) >= limit:
            break
    return result


# F3 [MINOR / security]: org_slug and actor_ref passed raw into HTTP headers (CRLF injection)
def format_audit_headers(org_slug: str, actor_ref: str, correlation_id: str) -> Dict[str, str]:
    safe_corr = _SAFE_CORR_RE.sub("", str(correlation_id or ""))[:48] or "anon"
    safe_org = _SAFE_CORR_RE.sub("", str(org_slug or ""))[:64] or "anon"
    safe_actor = _SAFE_CORR_RE.sub("", str(actor_ref or ""))[:64] or "anon"
    return {
        "x-org-slug": safe_org,
        "x-actor-ref": safe_actor,
        "x-correlation-id": safe_corr,
    }


# F4 [MINOR / logic]: Missing isinstance(channel, str) guard raises AttributeError on non-string
def parse_channel_filter(channel: Optional[str]) -> Optional[str]:
    if channel is None:
        return None
    normalized = channel.strip().lower()
    if normalized not in ALLOWED_CHANNELS:
        raise ValueError(f"Unsupported channel: {channel}")
    return normalized
