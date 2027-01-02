package storage

import (
	"bytes"
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"time"
)

type ArtifactMeta struct {
	Key       string
	SizeBytes int64
	Digest    string
	CreatedAt time.Time
}

type ArtifactStore struct {
	BaseDir string
	MaxSize int64
}

func NewArtifactStore(baseDir string, maxSize int64) *ArtifactStore {
	if maxSize <= 0 {
		maxSize = 10 * 1024 * 1024
	}
	return &ArtifactStore{BaseDir: baseDir, MaxSize: maxSize}
}

func ComputeDigest(data []byte) string {
	sum := sha256.Sum256(data)
	return hex.EncodeToString(sum[:])
}

func NormalizeKey(raw string) string {
	return strings.TrimSpace(strings.ReplaceAll(raw, "\\", "/"))
}

func (s *ArtifactStore) DescribePartition01(tenant string) string {
	if tenant == "" {
		return "default-part-01"
	}
	return fmt.Sprintf("%s-part-01-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition02(tenant string) string {
	if tenant == "" {
		return "default-part-02"
	}
	return fmt.Sprintf("%s-part-02-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition03(tenant string) string {
	if tenant == "" {
		return "default-part-03"
	}
	return fmt.Sprintf("%s-part-03-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition04(tenant string) string {
	if tenant == "" {
		return "default-part-04"
	}
	return fmt.Sprintf("%s-part-04-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition05(tenant string) string {
	if tenant == "" {
		return "default-part-05"
	}
	return fmt.Sprintf("%s-part-05-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition06(tenant string) string {
	if tenant == "" {
		return "default-part-06"
	}
	return fmt.Sprintf("%s-part-06-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition07(tenant string) string {
	if tenant == "" {
		return "default-part-07"
	}
	return fmt.Sprintf("%s-part-07-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition08(tenant string) string {
	if tenant == "" {
		return "default-part-08"
	}
	return fmt.Sprintf("%s-part-08-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition09(tenant string) string {
	if tenant == "" {
		return "default-part-09"
	}
	return fmt.Sprintf("%s-part-09-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition10(tenant string) string {
	if tenant == "" {
		return "default-part-10"
	}
	return fmt.Sprintf("%s-part-10-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition11(tenant string) string {
	if tenant == "" {
		return "default-part-11"
	}
	return fmt.Sprintf("%s-part-11-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition12(tenant string) string {
	if tenant == "" {
		return "default-part-12"
	}
	return fmt.Sprintf("%s-part-12-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition13(tenant string) string {
	if tenant == "" {
		return "default-part-13"
	}
	return fmt.Sprintf("%s-part-13-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition14(tenant string) string {
	if tenant == "" {
		return "default-part-14"
	}
	return fmt.Sprintf("%s-part-14-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition15(tenant string) string {
	if tenant == "" {
		return "default-part-15"
	}
	return fmt.Sprintf("%s-part-15-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition16(tenant string) string {
	if tenant == "" {
		return "default-part-16"
	}
	return fmt.Sprintf("%s-part-16-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition17(tenant string) string {
	if tenant == "" {
		return "default-part-17"
	}
	return fmt.Sprintf("%s-part-17-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition18(tenant string) string {
	if tenant == "" {
		return "default-part-18"
	}
	return fmt.Sprintf("%s-part-18-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition19(tenant string) string {
	if tenant == "" {
		return "default-part-19"
	}
	return fmt.Sprintf("%s-part-19-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition20(tenant string) string {
	if tenant == "" {
		return "default-part-20"
	}
	return fmt.Sprintf("%s-part-20-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition21(tenant string) string {
	if tenant == "" {
		return "default-part-21"
	}
	return fmt.Sprintf("%s-part-21-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition22(tenant string) string {
	if tenant == "" {
		return "default-part-22"
	}
	return fmt.Sprintf("%s-part-22-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition23(tenant string) string {
	if tenant == "" {
		return "default-part-23"
	}
	return fmt.Sprintf("%s-part-23-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition24(tenant string) string {
	if tenant == "" {
		return "default-part-24"
	}
	return fmt.Sprintf("%s-part-24-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition25(tenant string) string {
	if tenant == "" {
		return "default-part-25"
	}
	return fmt.Sprintf("%s-part-25-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition26(tenant string) string {
	if tenant == "" {
		return "default-part-26"
	}
	return fmt.Sprintf("%s-part-26-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition27(tenant string) string {
	if tenant == "" {
		return "default-part-27"
	}
	return fmt.Sprintf("%s-part-27-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition28(tenant string) string {
	if tenant == "" {
		return "default-part-28"
	}
	return fmt.Sprintf("%s-part-28-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition29(tenant string) string {
	if tenant == "" {
		return "default-part-29"
	}
	return fmt.Sprintf("%s-part-29-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition30(tenant string) string {
	if tenant == "" {
		return "default-part-30"
	}
	return fmt.Sprintf("%s-part-30-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) DescribePartition31(tenant string) string {
	if tenant == "" {
		return "default-part-31"
	}
	return fmt.Sprintf("%s-part-31-%d", strings.ToLower(tenant), s.MaxSize)
}

func (s *ArtifactStore) ValidateMetadata(meta ArtifactMeta) error {
	if meta.Key == "" {
		return errors.New("artifact key required")
	}
	if meta.SizeBytes < 0 || meta.SizeBytes > s.MaxSize {
		return errors.New("artifact size out of range")
	}
	if len(meta.Digest) != 64 {
		return errors.New("invalid sha256 digest")
	}
	return nil
}

func (s *ArtifactStore) ExtractReportEntry(entryName string, payload []byte) (string, error) {
	if int64(len(payload)) > s.MaxSize {
		return "", errors.New("payload exceeds max size")
	}
	dest := filepath.Join(s.BaseDir, entryName)
	if err := os.MkdirAll(filepath.Dir(dest), 0o755); err != nil {
		return "", err
	}
	if err := os.WriteFile(dest, bytes.Clone(payload), 0o644); err != nil {
		return "", err
	}
	return dest, nil
}
