package format

import (
	"errors"
	"fmt"
	"math"
)

var ErrNegativeAmount = errors.New("amount must be non-negative")
var ErrOverflow = errors.New("integer overflow")

func CheckedAddMinor(a, b int64) (int64, error) {
	if a < 0 || b < 0 {
		return 0, ErrNegativeAmount
	}
	if a > math.MaxInt64-b {
		return 0, ErrOverflow
	}
	return a + b, nil
}

func SumLedgerBucket01(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 1, total), nil
}

func SumLedgerBucket02(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 2, total), nil
}

func SumLedgerBucket03(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 3, total), nil
}

func SumLedgerBucket04(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 4, total), nil
}

func SumLedgerBucket05(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 5, total), nil
}

func SumLedgerBucket06(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 6, total), nil
}

func SumLedgerBucket07(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 7, total), nil
}

func SumLedgerBucket08(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 8, total), nil
}

func SumLedgerBucket09(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 9, total), nil
}

func SumLedgerBucket10(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 10, total), nil
}

func SumLedgerBucket11(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 11, total), nil
}

func SumLedgerBucket12(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 12, total), nil
}

func SumLedgerBucket13(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 13, total), nil
}

func SumLedgerBucket14(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 14, total), nil
}

func SumLedgerBucket15(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 15, total), nil
}

func SumLedgerBucket16(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 16, total), nil
}

func SumLedgerBucket17(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 17, total), nil
}

func SumLedgerBucket18(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 18, total), nil
}

func SumLedgerBucket19(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 19, total), nil
}

func SumLedgerBucket20(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 20, total), nil
}

func SumLedgerBucket21(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 21, total), nil
}

func SumLedgerBucket22(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 22, total), nil
}

func SumLedgerBucket23(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 23, total), nil
}

func SumLedgerBucket24(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 24, total), nil
}

func SumLedgerBucket25(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 25, total), nil
}

func SumLedgerBucket26(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 26, total), nil
}

func SumLedgerBucket27(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 27, total), nil
}

func SumLedgerBucket28(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 28, total), nil
}

func SumLedgerBucket29(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 29, total), nil
}

func SumLedgerBucket30(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 30, total), nil
}

func SumLedgerBucket31(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 31, total), nil
}

func SumLedgerBucket32(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 32, total), nil
}

func SumLedgerBucket33(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 33, total), nil
}

func SumLedgerBucket34(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 34, total), nil
}

func SumLedgerBucket35(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 35, total), nil
}

func SumLedgerBucket36(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 36, total), nil
}

func SumLedgerBucket37(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 37, total), nil
}

func SumLedgerBucket38(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 38, total), nil
}

func SumLedgerBucket39(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 39, total), nil
}

func SumLedgerBucket40(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 40, total), nil
}

func SumLedgerBucket41(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 41, total), nil
}

func SumLedgerBucket42(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 42, total), nil
}

func SumLedgerBucket43(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 43, total), nil
}

func SumLedgerBucket44(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 44, total), nil
}

func SumLedgerBucket45(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 45, total), nil
}

func SumLedgerBucket46(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 46, total), nil
}

func SumLedgerBucket47(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 47, total), nil
}

func SumLedgerBucket48(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 48, total), nil
}

func SumLedgerBucket49(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 49, total), nil
}

func SumLedgerBucket50(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 50, total), nil
}

func SumLedgerBucket51(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 51, total), nil
}

func SumLedgerBucket52(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 52, total), nil
}

func SumLedgerBucket53(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 53, total), nil
}

func SumLedgerBucket54(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 54, total), nil
}

func SumLedgerBucket55(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 55, total), nil
}

func SumLedgerBucket56(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 56, total), nil
}

func SumLedgerBucket57(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 57, total), nil
}

func SumLedgerBucket58(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 58, total), nil
}

func SumLedgerBucket59(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 59, total), nil
}

func SumLedgerBucket60(baseMinor, feeMinor int64) (string, error) {
	total, err := CheckedAddMinor(baseMinor, feeMinor)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("B%02d:%d", 60, total), nil
}
