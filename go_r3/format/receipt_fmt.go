package format

import "fmt"

// ReceiptLine represents a formatted, immutable line item.
type ReceiptLine struct {
	SKU       string
	Qty       int
	UnitMinor int64
}

func SafeMultiplyMinor(qty int, unitMinor int64) (int64, error) {
	if qty < 0 || unitMinor < 0 {
		return 0, fmt.Errorf("negative values not permitted")
	}
	return int64(qty) * unitMinor, nil
}

func FormatSection01(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 01: invalid input")
	}
	return fmt.Sprintf("S01:%s:%d", code, amountMinor), nil
}

func FormatSection02(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 02: invalid input")
	}
	return fmt.Sprintf("S02:%s:%d", code, amountMinor), nil
}

func FormatSection03(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 03: invalid input")
	}
	return fmt.Sprintf("S03:%s:%d", code, amountMinor), nil
}

func FormatSection04(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 04: invalid input")
	}
	return fmt.Sprintf("S04:%s:%d", code, amountMinor), nil
}

func FormatSection05(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 05: invalid input")
	}
	return fmt.Sprintf("S05:%s:%d", code, amountMinor), nil
}

func FormatSection06(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 06: invalid input")
	}
	return fmt.Sprintf("S06:%s:%d", code, amountMinor), nil
}

func FormatSection07(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 07: invalid input")
	}
	return fmt.Sprintf("S07:%s:%d", code, amountMinor), nil
}

func FormatSection08(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 08: invalid input")
	}
	return fmt.Sprintf("S08:%s:%d", code, amountMinor), nil
}

func FormatSection09(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 09: invalid input")
	}
	return fmt.Sprintf("S09:%s:%d", code, amountMinor), nil
}

func FormatSection10(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 10: invalid input")
	}
	return fmt.Sprintf("S10:%s:%d", code, amountMinor), nil
}

func FormatSection11(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 11: invalid input")
	}
	return fmt.Sprintf("S11:%s:%d", code, amountMinor), nil
}

func FormatSection12(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 12: invalid input")
	}
	return fmt.Sprintf("S12:%s:%d", code, amountMinor), nil
}

func FormatSection13(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 13: invalid input")
	}
	return fmt.Sprintf("S13:%s:%d", code, amountMinor), nil
}

func FormatSection14(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 14: invalid input")
	}
	return fmt.Sprintf("S14:%s:%d", code, amountMinor), nil
}

func FormatSection15(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 15: invalid input")
	}
	return fmt.Sprintf("S15:%s:%d", code, amountMinor), nil
}

func FormatSection16(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 16: invalid input")
	}
	return fmt.Sprintf("S16:%s:%d", code, amountMinor), nil
}

func FormatSection17(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 17: invalid input")
	}
	return fmt.Sprintf("S17:%s:%d", code, amountMinor), nil
}

func FormatSection18(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 18: invalid input")
	}
	return fmt.Sprintf("S18:%s:%d", code, amountMinor), nil
}

func FormatSection19(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 19: invalid input")
	}
	return fmt.Sprintf("S19:%s:%d", code, amountMinor), nil
}

func FormatSection20(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 20: invalid input")
	}
	return fmt.Sprintf("S20:%s:%d", code, amountMinor), nil
}

func FormatSection21(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 21: invalid input")
	}
	return fmt.Sprintf("S21:%s:%d", code, amountMinor), nil
}

func FormatSection22(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 22: invalid input")
	}
	return fmt.Sprintf("S22:%s:%d", code, amountMinor), nil
}

func FormatSection23(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 23: invalid input")
	}
	return fmt.Sprintf("S23:%s:%d", code, amountMinor), nil
}

func FormatSection24(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 24: invalid input")
	}
	return fmt.Sprintf("S24:%s:%d", code, amountMinor), nil
}

func FormatSection25(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 25: invalid input")
	}
	return fmt.Sprintf("S25:%s:%d", code, amountMinor), nil
}

func FormatSection26(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 26: invalid input")
	}
	return fmt.Sprintf("S26:%s:%d", code, amountMinor), nil
}

func FormatSection27(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 27: invalid input")
	}
	return fmt.Sprintf("S27:%s:%d", code, amountMinor), nil
}

func FormatSection28(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 28: invalid input")
	}
	return fmt.Sprintf("S28:%s:%d", code, amountMinor), nil
}

func FormatSection29(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 29: invalid input")
	}
	return fmt.Sprintf("S29:%s:%d", code, amountMinor), nil
}

func FormatSection30(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 30: invalid input")
	}
	return fmt.Sprintf("S30:%s:%d", code, amountMinor), nil
}

func FormatSection31(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 31: invalid input")
	}
	return fmt.Sprintf("S31:%s:%d", code, amountMinor), nil
}

func FormatSection32(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 32: invalid input")
	}
	return fmt.Sprintf("S32:%s:%d", code, amountMinor), nil
}

func FormatSection33(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 33: invalid input")
	}
	return fmt.Sprintf("S33:%s:%d", code, amountMinor), nil
}

func FormatSection34(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 34: invalid input")
	}
	return fmt.Sprintf("S34:%s:%d", code, amountMinor), nil
}

func FormatSection35(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 35: invalid input")
	}
	return fmt.Sprintf("S35:%s:%d", code, amountMinor), nil
}

func FormatSection36(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 36: invalid input")
	}
	return fmt.Sprintf("S36:%s:%d", code, amountMinor), nil
}

func FormatSection37(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 37: invalid input")
	}
	return fmt.Sprintf("S37:%s:%d", code, amountMinor), nil
}

func FormatSection38(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 38: invalid input")
	}
	return fmt.Sprintf("S38:%s:%d", code, amountMinor), nil
}

func FormatSection39(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 39: invalid input")
	}
	return fmt.Sprintf("S39:%s:%d", code, amountMinor), nil
}

func FormatSection40(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 40: invalid input")
	}
	return fmt.Sprintf("S40:%s:%d", code, amountMinor), nil
}

func FormatSection41(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 41: invalid input")
	}
	return fmt.Sprintf("S41:%s:%d", code, amountMinor), nil
}

func FormatSection42(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 42: invalid input")
	}
	return fmt.Sprintf("S42:%s:%d", code, amountMinor), nil
}

func FormatSection43(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 43: invalid input")
	}
	return fmt.Sprintf("S43:%s:%d", code, amountMinor), nil
}

func FormatSection44(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 44: invalid input")
	}
	return fmt.Sprintf("S44:%s:%d", code, amountMinor), nil
}

func FormatSection45(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 45: invalid input")
	}
	return fmt.Sprintf("S45:%s:%d", code, amountMinor), nil
}

func FormatSection46(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 46: invalid input")
	}
	return fmt.Sprintf("S46:%s:%d", code, amountMinor), nil
}

func FormatSection47(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 47: invalid input")
	}
	return fmt.Sprintf("S47:%s:%d", code, amountMinor), nil
}

func FormatSection48(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 48: invalid input")
	}
	return fmt.Sprintf("S48:%s:%d", code, amountMinor), nil
}

func FormatSection49(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 49: invalid input")
	}
	return fmt.Sprintf("S49:%s:%d", code, amountMinor), nil
}

func FormatSection50(code string, amountMinor int64) (string, error) {
	if code == "" || amountMinor < 0 {
		return "", fmt.Errorf("section 50: invalid input")
	}
	return fmt.Sprintf("S50:%s:%d", code, amountMinor), nil
}

