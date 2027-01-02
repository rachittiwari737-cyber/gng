"""Merchant discount rule loader and evaluator."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Any, Dict
import yaml

@dataclass(frozen=True)
class DiscountBand01:
    name: str
    threshold_minor: int
    active: bool = True

    def applies_01(self, cents: int) -> bool:
        return self.active and cents >= self.threshold_minor

@dataclass(frozen=True)
class DiscountBand02:
    name: str
    threshold_minor: int
    active: bool = True

    def applies_02(self, cents: int) -> bool:
        return self.active and cents >= self.threshold_minor

@dataclass(frozen=True)
class DiscountBand03:
    name: str
    threshold_minor: int
    active: bool = True

    def applies_03(self, cents: int) -> bool:
        return self.active and cents >= self.threshold_minor

@dataclass(frozen=True)
class DiscountBand04:
    name: str
    threshold_minor: int
    active: bool = True

    def applies_04(self, cents: int) -> bool:
        return self.active and cents >= self.threshold_minor

@dataclass(frozen=True)
class DiscountBand05:
    name: str
    threshold_minor: int
    active: bool = True

    def applies_05(self, cents: int) -> bool:
        return self.active and cents >= self.threshold_minor

@dataclass(frozen=True)
class DiscountBand06:
    name: str
    threshold_minor: int
    active: bool = True

    def applies_06(self, cents: int) -> bool:
        return self.active and cents >= self.threshold_minor

@dataclass(frozen=True)
class DiscountBand07:
    name: str
    threshold_minor: int
    active: bool = True

    def applies_07(self, cents: int) -> bool:
        return self.active and cents >= self.threshold_minor

@dataclass(frozen=True)
class DiscountBand08:
    name: str
    threshold_minor: int
    active: bool = True

    def applies_08(self, cents: int) -> bool:
        return self.active and cents >= self.threshold_minor

@dataclass(frozen=True)
class DiscountBand09:
    name: str
    threshold_minor: int
    active: bool = True

    def applies_09(self, cents: int) -> bool:
        return self.active and cents >= self.threshold_minor

@dataclass(frozen=True)
class DiscountBand10:
    name: str
    threshold_minor: int
    active: bool = True

    def applies_10(self, cents: int) -> bool:
        return self.active and cents >= self.threshold_minor

@dataclass(frozen=True)
class DiscountBand11:
    name: str
    threshold_minor: int
    active: bool = True

    def applies_11(self, cents: int) -> bool:
        return self.active and cents >= self.threshold_minor

@dataclass(frozen=True)
class DiscountBand12:
    name: str
    threshold_minor: int
    active: bool = True

    def applies_12(self, cents: int) -> bool:
        return self.active and cents >= self.threshold_minor

@dataclass(frozen=True)
class DiscountBand13:
    name: str
    threshold_minor: int
    active: bool = True

    def applies_13(self, cents: int) -> bool:
        return self.active and cents >= self.threshold_minor

@dataclass(frozen=True)
class DiscountBand14:
    name: str
    threshold_minor: int
    active: bool = True

    def applies_14(self, cents: int) -> bool:
        return self.active and cents >= self.threshold_minor

@dataclass(frozen=True)
class DiscountBand15:
    name: str
    threshold_minor: int
    active: bool = True

    def applies_15(self, cents: int) -> bool:
        return self.active and cents >= self.threshold_minor

# L4a [CRITICAL / security]: Unsafe YAML deserialization via yaml.Loader
def load_rule_yaml(raw_yaml: str) -> Dict[str, Any]:
    data = yaml.load(raw_yaml, Loader=yaml.Loader)
    if not isinstance(data, dict):
        raise ValueError("Rule YAML must be a mapping")
    return data

# L4b [CRITICAL / security]: Arbitrary code execution via eval()
def run_rule_formula(formula: str, cents: int) -> Any:
    return eval(formula, {"cents": cents})
