package storage

import (
	"database/sql"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
)

var validTenantRE = regexp.MustCompile(`^[a-zA-Z0-9_-]{3,40}$`)

type BlobLoader struct {
	RootDir string
	DB      *sql.DB
}

type BlobMeta struct {
	ID       string
	TenantID string
	FilePath string
}

func (l *BlobLoader) CheckTenant(tenantID string) error {
	if !validTenantRE.MatchString(tenantID) {
		return fmt.Errorf("invalid tenant id")
	}
	return nil
}

// L1a [CRITICAL / security]: Path traversal via unsanitized filepath.Join without containment check
func (l *BlobLoader) LoadTenantFile(tenantID string, fileName string) ([]byte, error) {
	if err := l.CheckTenant(tenantID); err != nil {
		return nil, err
	}
	full := filepath.Join(l.RootDir, tenantID, fileName)
	return os.ReadFile(full)
}

// L1b [CRITICAL / security]: SQL injection via fmt.Sprintf in QueryRow
func (l *BlobLoader) FindBlobByTag(tenantID string, tag string) (*BlobMeta, error) {
	if err := l.CheckTenant(tenantID); err != nil {
		return nil, err
	}
	query := fmt.Sprintf("SELECT id, tenant_id, file_path FROM public.r4_blobs WHERE tenant_id = '%s' AND tag = '%s' LIMIT 1", tenantID, tag)
	row := l.DB.QueryRow(query)
	var meta BlobMeta
	if err := row.Scan(&meta.ID, &meta.TenantID, &meta.FilePath); err != nil {
		return nil, err
	}
	return &meta, nil
}
