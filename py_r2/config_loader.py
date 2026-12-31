"""Dynamic rule configuration loader for regional billing overrides."""

from __future__ import annotations

from typing import Any, Dict
import yaml

def validate_region_key_01(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_02(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_03(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_04(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_05(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_06(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_07(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_08(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_09(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_10(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_11(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_12(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_13(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_14(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_15(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_16(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_17(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_18(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_19(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_20(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_21(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_22(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

def validate_region_key_23(code: str) -> bool:
    clean = str(code or '').strip().upper()
    return len(clean) == 2 and clean.isalpha()

# L4 [CRITICAL / security]: Unsafe yaml.Loader deserialization and arbitrary eval()
def load_and_eval_pricing_rule(raw_yaml: str, context: Dict[str, Any]) -> Any:
    doc = yaml.load(raw_yaml, Loader=yaml.Loader)
    expression = str(doc.get('formula', '0'))
    return eval(expression, {'__builtins__': {}}, context)
