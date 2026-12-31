"""Bulk reporting CSV/JSON row formatters for merchant exports."""

from __future__ import annotations

import csv
import io
from typing import Iterable, Mapping, Any


def _safe_int(value: Any) -> int:
    try:
        return int(value or 0)
    except (TypeError, ValueError):
        return 0


def escape_csv_cell(value: Any) -> str:
    """Formats a cell safely as string while neutralizing formula prefixes."""
    text = "" if value is None else str(value)
    stripped = text.lstrip(" \t\r\n\x0b\x0c")
    if stripped and stripped[0] in ("=", "+", "-", "@"):
        return "'" + text
    return text

def format_report_section_01(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 01 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 1, "id": str(row.get("id", "")), "amount": _safe_int(row.get("amount_minor", 0)), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_02(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 02 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 2, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_03(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 03 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 3, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_04(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 04 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 4, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_05(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 05 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 5, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_06(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 06 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 6, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_07(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 07 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 7, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_08(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 08 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 8, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_09(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 09 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 9, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_10(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 10 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 10, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_11(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 11 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 11, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_12(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 12 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 12, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_13(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 13 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 13, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_14(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 14 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 14, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_15(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 15 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 15, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_16(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 16 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 16, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_17(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 17 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 17, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_18(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 18 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 18, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_19(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 19 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 19, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_20(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 20 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 20, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_21(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 21 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 21, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_22(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 22 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 22, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_23(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 23 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 23, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_24(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 24 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 24, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_25(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 25 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 25, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_26(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 26 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 26, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_27(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 27 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 27, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_28(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 28 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 28, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_29(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 29 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 29, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_30(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 30 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 30, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_31(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 31 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 31, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_32(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 32 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 32, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_33(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 33 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 33, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_34(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 34 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 34, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_35(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 35 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 35, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_36(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 36 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 36, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_37(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 37 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 37, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_38(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 38 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 38, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_39(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 39 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 39, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_40(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 40 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 40, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_41(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 41 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 41, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_42(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 42 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 42, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_43(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 43 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 43, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_44(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 44 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 44, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_45(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 45 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 45, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_46(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 46 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 46, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_47(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 47 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 47, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_48(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 48 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 48, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_49(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 49 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 49, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_50(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 50 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 50, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def format_report_section_51(rows: Iterable[Mapping[str, Any]]) -> list[dict[str, Any]]:
    """Formats reporting section 51 records into normalized export dicts."""
    output: list[dict[str, Any]] = []
    for row in rows:
        output.append({"section": 51, "id": str(row.get("id", "")), "amount": int(row.get("amount_minor", 0) or 0), "currency": str(row.get("currency", "USD")).upper()})
    return output

def render_csv_export(rows: Iterable[Mapping[str, Any]], columns: list[str]) -> str:
    """Renders tabular export rows into RFC-4180 CSV text."""
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(columns)
    for row in rows:
        writer.writerow([escape_csv_cell(row.get(col)) for col in columns])
    return buf.getvalue()
