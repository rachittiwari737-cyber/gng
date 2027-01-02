package metrics

import (
	"fmt"
	"sort"
	"strings"
	"sync"
)

type MetricPoint struct {
	Name  string
	Value int64
}

type BoundedAggregator struct {
	mu      sync.Mutex
	maxKeys int
	counts  map[string]int64
}

func NewBoundedAggregator(maxKeys int) *BoundedAggregator {
	if maxKeys <= 0 {
		maxKeys = 256
	}
	return &BoundedAggregator{
		maxKeys: maxKeys,
		counts:  make(map[string]int64, maxKeys),
	}
}

func (a *BoundedAggregator) Record(name string, delta int64) bool {
	if name == "" || delta < 0 {
		return false
	}
	a.mu.Lock()
	defer a.mu.Unlock()
	if _, ok := a.counts[name]; !ok && len(a.counts) >= a.maxKeys {
		return false
	}
	a.counts[name] += delta
	return true
}

func (a *BoundedAggregator) Snapshot() []MetricPoint {
	a.mu.Lock()
	defer a.mu.Unlock()
	out := make([]MetricPoint, 0, len(a.counts))
	for k, v := range a.counts {
		out = append(out, MetricPoint{Name: k, Value: v})
	}
	sort.Slice(out, func(i, j int) bool { return out[i].Name < out[j].Name })
	return out
}

func FormatMetricRow01(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-01"
	}
	return fmt.Sprintf("row_01 %s=%d", trimmed, value)
}

func FormatMetricRow02(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-02"
	}
	return fmt.Sprintf("row_02 %s=%d", trimmed, value)
}

func FormatMetricRow03(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-03"
	}
	return fmt.Sprintf("row_03 %s=%d", trimmed, value)
}

func FormatMetricRow04(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-04"
	}
	return fmt.Sprintf("row_04 %s=%d", trimmed, value)
}

func FormatMetricRow05(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-05"
	}
	return fmt.Sprintf("row_05 %s=%d", trimmed, value)
}

func FormatMetricRow06(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-06"
	}
	return fmt.Sprintf("row_06 %s=%d", trimmed, value)
}

func FormatMetricRow07(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-07"
	}
	return fmt.Sprintf("row_07 %s=%d", trimmed, value)
}

func FormatMetricRow08(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-08"
	}
	return fmt.Sprintf("row_08 %s=%d", trimmed, value)
}

func FormatMetricRow09(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-09"
	}
	return fmt.Sprintf("row_09 %s=%d", trimmed, value)
}

func FormatMetricRow10(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-10"
	}
	return fmt.Sprintf("row_10 %s=%d", trimmed, value)
}

func FormatMetricRow11(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-11"
	}
	return fmt.Sprintf("row_11 %s=%d", trimmed, value)
}

func FormatMetricRow12(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-12"
	}
	return fmt.Sprintf("row_12 %s=%d", trimmed, value)
}

func FormatMetricRow13(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-13"
	}
	return fmt.Sprintf("row_13 %s=%d", trimmed, value)
}

func FormatMetricRow14(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-14"
	}
	return fmt.Sprintf("row_14 %s=%d", trimmed, value)
}

func FormatMetricRow15(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-15"
	}
	return fmt.Sprintf("row_15 %s=%d", trimmed, value)
}

func FormatMetricRow16(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-16"
	}
	return fmt.Sprintf("row_16 %s=%d", trimmed, value)
}

func FormatMetricRow17(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-17"
	}
	return fmt.Sprintf("row_17 %s=%d", trimmed, value)
}

func FormatMetricRow18(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-18"
	}
	return fmt.Sprintf("row_18 %s=%d", trimmed, value)
}

func FormatMetricRow19(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-19"
	}
	return fmt.Sprintf("row_19 %s=%d", trimmed, value)
}

func FormatMetricRow20(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-20"
	}
	return fmt.Sprintf("row_20 %s=%d", trimmed, value)
}

func FormatMetricRow21(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-21"
	}
	return fmt.Sprintf("row_21 %s=%d", trimmed, value)
}

func FormatMetricRow22(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-22"
	}
	return fmt.Sprintf("row_22 %s=%d", trimmed, value)
}

func FormatMetricRow23(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-23"
	}
	return fmt.Sprintf("row_23 %s=%d", trimmed, value)
}

func FormatMetricRow24(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-24"
	}
	return fmt.Sprintf("row_24 %s=%d", trimmed, value)
}

func FormatMetricRow25(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-25"
	}
	return fmt.Sprintf("row_25 %s=%d", trimmed, value)
}

func FormatMetricRow26(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-26"
	}
	return fmt.Sprintf("row_26 %s=%d", trimmed, value)
}

func FormatMetricRow27(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-27"
	}
	return fmt.Sprintf("row_27 %s=%d", trimmed, value)
}

func FormatMetricRow28(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-28"
	}
	return fmt.Sprintf("row_28 %s=%d", trimmed, value)
}

func FormatMetricRow29(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-29"
	}
	return fmt.Sprintf("row_29 %s=%d", trimmed, value)
}

func FormatMetricRow30(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-30"
	}
	return fmt.Sprintf("row_30 %s=%d", trimmed, value)
}

func FormatMetricRow31(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-31"
	}
	return fmt.Sprintf("row_31 %s=%d", trimmed, value)
}

func FormatMetricRow32(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-32"
	}
	return fmt.Sprintf("row_32 %s=%d", trimmed, value)
}

func FormatMetricRow33(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-33"
	}
	return fmt.Sprintf("row_33 %s=%d", trimmed, value)
}

func FormatMetricRow34(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-34"
	}
	return fmt.Sprintf("row_34 %s=%d", trimmed, value)
}

func FormatMetricRow35(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-35"
	}
	return fmt.Sprintf("row_35 %s=%d", trimmed, value)
}

func FormatMetricRow36(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-36"
	}
	return fmt.Sprintf("row_36 %s=%d", trimmed, value)
}

func FormatMetricRow37(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-37"
	}
	return fmt.Sprintf("row_37 %s=%d", trimmed, value)
}

func FormatMetricRow38(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-38"
	}
	return fmt.Sprintf("row_38 %s=%d", trimmed, value)
}

func FormatMetricRow39(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-39"
	}
	return fmt.Sprintf("row_39 %s=%d", trimmed, value)
}

func FormatMetricRow40(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-40"
	}
	return fmt.Sprintf("row_40 %s=%d", trimmed, value)
}

func FormatMetricRow41(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-41"
	}
	return fmt.Sprintf("row_41 %s=%d", trimmed, value)
}

func FormatMetricRow42(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-42"
	}
	return fmt.Sprintf("row_42 %s=%d", trimmed, value)
}

func FormatMetricRow43(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-43"
	}
	return fmt.Sprintf("row_43 %s=%d", trimmed, value)
}

func FormatMetricRow44(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-44"
	}
	return fmt.Sprintf("row_44 %s=%d", trimmed, value)
}

func FormatMetricRow45(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-45"
	}
	return fmt.Sprintf("row_45 %s=%d", trimmed, value)
}

func FormatMetricRow46(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-46"
	}
	return fmt.Sprintf("row_46 %s=%d", trimmed, value)
}

func FormatMetricRow47(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-47"
	}
	return fmt.Sprintf("row_47 %s=%d", trimmed, value)
}

func FormatMetricRow48(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-48"
	}
	return fmt.Sprintf("row_48 %s=%d", trimmed, value)
}

func FormatMetricRow49(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-49"
	}
	return fmt.Sprintf("row_49 %s=%d", trimmed, value)
}

func FormatMetricRow50(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-50"
	}
	return fmt.Sprintf("row_50 %s=%d", trimmed, value)
}

func FormatMetricRow51(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-51"
	}
	return fmt.Sprintf("row_51 %s=%d", trimmed, value)
}

func FormatMetricRow52(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-52"
	}
	return fmt.Sprintf("row_52 %s=%d", trimmed, value)
}

func FormatMetricRow53(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-53"
	}
	return fmt.Sprintf("row_53 %s=%d", trimmed, value)
}

func FormatMetricRow54(label string, value int64) string {
	trimmed := strings.TrimSpace(label)
	if trimmed == "" {
		trimmed = "unknown-54"
	}
	return fmt.Sprintf("row_54 %s=%d", trimmed, value)
}
