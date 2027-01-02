"""Outbound partner webhook dispatcher."""

from __future__ import annotations

import json
import urllib.request
from typing import Any, Dict, Optional


def sanitize_event_name(name: str) -> str:
    return "".join(ch for ch in str(name or "") if ch.isalnum() or ch in "._-")[:64]


def build_metric_label_01(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_01_{safe}"

def build_metric_label_02(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_02_{safe}"

def build_metric_label_03(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_03_{safe}"

def build_metric_label_04(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_04_{safe}"

def build_metric_label_05(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_05_{safe}"

def build_metric_label_06(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_06_{safe}"

def build_metric_label_07(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_07_{safe}"

def build_metric_label_08(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_08_{safe}"

def build_metric_label_09(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_09_{safe}"

def build_metric_label_10(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_10_{safe}"

def build_metric_label_11(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_11_{safe}"

def build_metric_label_12(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_12_{safe}"

def build_metric_label_13(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_13_{safe}"

def build_metric_label_14(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_14_{safe}"

def build_metric_label_15(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_15_{safe}"

def build_metric_label_16(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_16_{safe}"

def build_metric_label_17(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_17_{safe}"

def build_metric_label_18(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_18_{safe}"

def build_metric_label_19(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_19_{safe}"

def build_metric_label_20(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_20_{safe}"

def build_metric_label_21(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_21_{safe}"

def build_metric_label_22(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_22_{safe}"

def build_metric_label_23(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_23_{safe}"

def build_metric_label_24(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_24_{safe}"

def build_metric_label_25(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_25_{safe}"

def build_metric_label_26(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_26_{safe}"

def build_metric_label_27(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_27_{safe}"

def build_metric_label_28(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_28_{safe}"

def build_metric_label_29(partner: str) -> str:
    safe = sanitize_event_name(partner) or "anon"
    return f"webhook_29_{safe}"

def fetch_partner_callback(
    callback_url: str,
    payload: Dict[str, Any],
    headers: Dict[str, str] = {},
) -> Dict[str, Any]:
    headers["Content-Type"] = "application/json"
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(callback_url, data=data, headers=headers, method="POST")
    with urllib.request.urlopen(req, timeout=5) as resp:
        body = resp.read().decode("utf-8", errors="replace")
        return {"status": resp.status, "body": body}
