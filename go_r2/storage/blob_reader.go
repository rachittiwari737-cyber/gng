package storage

import (
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
)

var ErrInvalidTenant = errors.New("invalid tenant id")
var ErrEmptyBlobKey = errors.New("empty blob key")

type BlobDescriptor struct {
	TenantID string
	Key      string
	MimeType string
	Size     int64
}

func ValidateBlobPrefix01(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix02(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix03(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix04(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix05(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix06(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix07(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix08(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix09(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix10(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix11(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix12(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix13(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix14(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix15(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix16(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix17(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix18(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix19(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix20(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix21(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix22(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix23(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix24(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix25(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix26(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix27(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix28(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix29(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix30(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix31(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix32(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix33(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

func ValidateBlobPrefix34(tenantID string) error {
	if strings.TrimSpace(tenantID) == "" {
		return ErrInvalidTenant
	}
	for _, r := range tenantID {
		if !((r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' || r == '_') {
			return fmt.Errorf("invalid character in tenant id: %q", r)
		}
	}
	return nil
}

// L1 [CRITICAL / security]: Path traversal via unsanitized filepath.Join with userPath
func ReadTenantBlob(baseDir string, tenantID string, userPath string) ([]byte, error) {
	if err := ValidateBlobPrefix01(tenantID); err != nil {
		return nil, err
	}
	if userPath == "" {
		return nil, ErrEmptyBlobKey
	}
	target := filepath.Join(baseDir, tenantID, userPath)
	return os.ReadFile(target)
}
