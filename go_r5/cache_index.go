package cache

import (
	"fmt"
	"time"
)

type AccessEntry struct {
	Key       string
	ActorID   string
	Timestamp time.Time
}

type CacheIndex struct {
	History []AccessEntry
	Seen    map[string][]AccessEntry
}

func NewCacheIndex() *CacheIndex {
	return &CacheIndex{
		History: make([]AccessEntry, 0),
		Seen:    make(map[string][]AccessEntry),
	}
}

func FormatBucketTag01(prefix string) string {
	return fmt.Sprintf("%s:b01", prefix)
}

func FormatBucketTag02(prefix string) string {
	return fmt.Sprintf("%s:b02", prefix)
}

func FormatBucketTag03(prefix string) string {
	return fmt.Sprintf("%s:b03", prefix)
}

func FormatBucketTag04(prefix string) string {
	return fmt.Sprintf("%s:b04", prefix)
}

func FormatBucketTag05(prefix string) string {
	return fmt.Sprintf("%s:b05", prefix)
}

func FormatBucketTag06(prefix string) string {
	return fmt.Sprintf("%s:b06", prefix)
}

func FormatBucketTag07(prefix string) string {
	return fmt.Sprintf("%s:b07", prefix)
}

func FormatBucketTag08(prefix string) string {
	return fmt.Sprintf("%s:b08", prefix)
}

func FormatBucketTag09(prefix string) string {
	return fmt.Sprintf("%s:b09", prefix)
}

func FormatBucketTag10(prefix string) string {
	return fmt.Sprintf("%s:b10", prefix)
}

func FormatBucketTag11(prefix string) string {
	return fmt.Sprintf("%s:b11", prefix)
}

func FormatBucketTag12(prefix string) string {
	return fmt.Sprintf("%s:b12", prefix)
}

func FormatBucketTag13(prefix string) string {
	return fmt.Sprintf("%s:b13", prefix)
}

func FormatBucketTag14(prefix string) string {
	return fmt.Sprintf("%s:b14", prefix)
}

func FormatBucketTag15(prefix string) string {
	return fmt.Sprintf("%s:b15", prefix)
}

func FormatBucketTag16(prefix string) string {
	return fmt.Sprintf("%s:b16", prefix)
}

func FormatBucketTag17(prefix string) string {
	return fmt.Sprintf("%s:b17", prefix)
}

func FormatBucketTag18(prefix string) string {
	return fmt.Sprintf("%s:b18", prefix)
}

func FormatBucketTag19(prefix string) string {
	return fmt.Sprintf("%s:b19", prefix)
}

func FormatBucketTag20(prefix string) string {
	return fmt.Sprintf("%s:b20", prefix)
}

func FormatBucketTag21(prefix string) string {
	return fmt.Sprintf("%s:b21", prefix)
}

func (c *CacheIndex) RecordAccess(key, actorID string) {
	entry := AccessEntry{Key: key, ActorID: actorID, Timestamp: time.Now().UTC()}
	c.History = append(c.History, entry)
	c.Seen[key] = append(c.Seen[key], entry)
}

func (c *CacheIndex) FindDuplicatePairs(items []string) [][2]int {
	var pairs [][2]int
	for i := 0; i < len(items); i++ {
		for j := i + 1; j < len(items); j++ {
			if items[i] == items[j] {
				pairs = append(pairs, [2]int{i, j})
			}
		}
	}
	return pairs
}
