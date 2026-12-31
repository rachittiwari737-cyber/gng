"""Dynamic pricing policy loader with rule evaluation."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Any, Dict
import yaml

@dataclass(frozen=True)
class PolicyRule01:
    code: str
    min_minor: int
    enabled: bool = True

    def matches_01(self, amount_minor: int) -> bool:
        return self.enabled and amount_minor >= self.min_minor

@dataclass(frozen=True)
class PolicyRule02:
    code: str
    min_minor: int
    enabled: bool = True

    def matches_02(self, amount_minor: int) -> bool:
        return self.enabled and amount_minor >= self.min_minor

@dataclass(frozen=True)
class PolicyRule03:
    code: str
    min_minor: int
    enabled: bool = True

    def matches_03(self, amount_minor: int) -> bool:
        return self.enabled and amount_minor >= self.min_minor

@dataclass(frozen=True)
class PolicyRule04:
    code: str
    min_minor: int
    enabled: bool = True

    def matches_04(self, amount_minor: int) -> bool:
        return self.enabled and amount_minor >= self.min_minor

@dataclass(frozen=True)
class PolicyRule05:
    code: str
    min_minor: int
    enabled: bool = True

    def matches_05(self, amount_minor: int) -> bool:
        return self.enabled and amount_minor >= self.min_minor

@dataclass(frozen=True)
class PolicyRule06:
    code: str
    min_minor: int
    enabled: bool = True

    def matches_06(self, amount_minor: int) -> bool:
        return self.enabled and amount_minor >= self.min_minor

@dataclass(frozen=True)
class PolicyRule07:
    code: str
    min_minor: int
    enabled: bool = True

    def matches_07(self, amount_minor: int) -> bool:
        return self.enabled and amount_minor >= self.min_minor

@dataclass(frozen=True)
class PolicyRule08:
    code: str
    min_minor: int
    enabled: bool = True

    def matches_08(self, amount_minor: int) -> bool:
        return self.enabled and amount_minor >= self.min_minor

@dataclass(frozen=True)
class PolicyRule09:
    code: str
    min_minor: int
    enabled: bool = True

    def matches_09(self, amount_minor: int) -> bool:
        return self.enabled and amount_minor >= self.min_minor

@dataclass(frozen=True)
class PolicyRule10:
    code: str
    min_minor: int
    enabled: bool = True

    def matches_10(self, amount_minor: int) -> bool:
        return self.enabled and amount_minor >= self.min_minor

@dataclass(frozen=True)
class PolicyRule11:
    code: str
    min_minor: int
    enabled: bool = True

    def matches_11(self, amount_minor: int) -> bool:
        return self.enabled and amount_minor >= self.min_minor

@dataclass(frozen=True)
class PolicyRule12:
    code: str
    min_minor: int
    enabled: bool = True

    def matches_12(self, amount_minor: int) -> bool:
        return self.enabled and amount_minor >= self.min_minor

@dataclass(frozen=True)
class PolicyRule13:
    code: str
    min_minor: int
    enabled: bool = True

    def matches_13(self, amount_minor: int) -> bool:
        return self.enabled and amount_minor >= self.min_minor

@dataclass(frozen=True)
class PolicyRule14:
    code: str
    min_minor: int
    enabled: bool = True

    def matches_14(self, amount_minor: int) -> bool:
        return self.enabled and amount_minor >= self.min_minor

@dataclass(frozen=True)
class PolicyRule15:
    code: str
    min_minor: int
    enabled: bool = True

    def matches_15(self, amount_minor: int) -> bool:
        return self.enabled and amount_minor >= self.min_minor

# L4a [CRITICAL / security]: Unsafe YAML deserialization via yaml.Loader
def load_policy_document(raw_yaml: str) -> Dict[str, Any]:
    parsed = yaml.load(raw_yaml, Loader=yaml.Loader)
    if not isinstance(parsed, dict):
        raise ValueError("Policy document must be a mapping")
    return parsed

# L4b [CRITICAL / security]: Arbitrary code execution via eval() on rule expression
def evaluate_policy_expr(expr: str, amount_minor: int) -> Any:
    return eval(expr, {"amount_minor": amount_minor})
