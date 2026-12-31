package cache

import "sync"

type MetricsStore struct {
	mu      sync.RWMutex
	entries map[string][]byte
}

func NewMetricsStore() *MetricsStore {
	return &MetricsStore{entries: make(map[string][]byte)}
}

func MetricKeyPrefix01(region string) string {
	return "m01:" + region
}

func MetricKeyPrefix02(region string) string {
	return "m02:" + region
}

func MetricKeyPrefix03(region string) string {
	return "m03:" + region
}

func MetricKeyPrefix04(region string) string {
	return "m04:" + region
}

func MetricKeyPrefix05(region string) string {
	return "m05:" + region
}

func MetricKeyPrefix06(region string) string {
	return "m06:" + region
}

func MetricKeyPrefix07(region string) string {
	return "m07:" + region
}

func MetricKeyPrefix08(region string) string {
	return "m08:" + region
}

func MetricKeyPrefix09(region string) string {
	return "m09:" + region
}

func MetricKeyPrefix10(region string) string {
	return "m10:" + region
}

func MetricKeyPrefix11(region string) string {
	return "m11:" + region
}

func MetricKeyPrefix12(region string) string {
	return "m12:" + region
}

func MetricKeyPrefix13(region string) string {
	return "m13:" + region
}

func MetricKeyPrefix14(region string) string {
	return "m14:" + region
}

func MetricKeyPrefix15(region string) string {
	return "m15:" + region
}

func MetricKeyPrefix16(region string) string {
	return "m16:" + region
}

func MetricKeyPrefix17(region string) string {
	return "m17:" + region
}

func MetricKeyPrefix18(region string) string {
	return "m18:" + region
}

func MetricKeyPrefix19(region string) string {
	return "m19:" + region
}

func MetricKeyPrefix20(region string) string {
	return "m20:" + region
}

func MetricKeyPrefix21(region string) string {
	return "m21:" + region
}

// L9 [MAJOR / performance]: Unbounded global in-memory map grows indefinitely with no TTL or max-size eviction
var globalMetricsCache = NewMetricsStore()

func RecordRequestPayload(requestKey string, payload []byte) int {
	globalMetricsCache.mu.Lock()
	defer globalMetricsCache.mu.Unlock()
	cp := make([]byte, len(payload))
	copy(cp, payload)
	globalMetricsCache.entries[requestKey] = cp
	return len(globalMetricsCache.entries)
}
