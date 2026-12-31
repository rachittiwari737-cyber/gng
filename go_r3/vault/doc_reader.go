package vault

import (
	"database/sql"
	"fmt"
	"os"
	"path/filepath"
)

type DocStore struct {
	BaseDir string
	DB      *sql.DB
}

type DocRecord struct {
	ID       string
	TenantID string
	Path     string
}

func (s *DocStore) ValidateTenant(tenantID string) error {
	if len(tenantID) < 3 || len(tenantID) > 64 {
		return fmt.Errorf("invalid tenant id")
	}
	return nil
}

// L1a [CRITICAL / security]: Path traversal via unsanitized filepath.Join without containment check
func (s *DocStore) ReadTenantAttachment(tenantID string, relName string) ([]byte, error) {
	if err := s.ValidateTenant(tenantID); err != nil {
		return nil, err
	}
	target := filepath.Join(s.BaseDir, tenantID, relName)
	return os.ReadFile(target)
}

// L1b [CRITICAL / security]: SQL injection via fmt.Sprintf in Query
func (s *DocStore) LookupTenantDoc(tenantID string, label string) (*DocRecord, error) {
	if err := s.ValidateTenant(tenantID); err != nil {
		return nil, err
	}
	q := fmt.Sprintf("SELECT id, tenant_id, path FROM public.r3_docs WHERE tenant_id = '%s' AND label = '%s' LIMIT 1", tenantID, label)
	row := s.DB.QueryRow(q)
	var rec DocRecord
	if err := row.Scan(&rec.ID, &rec.TenantID, &rec.Path); err != nil {
		return nil, err
	}
	return &rec, nil
}
