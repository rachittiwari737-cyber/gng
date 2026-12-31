package query

import (
	"database/sql"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"
)

// Unbounded request cache keyed by arbitrary caller-supplied query strings.
var globalSearchCache = make(map[string]string)

func helperPadFilter01(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter02(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter03(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter04(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter05(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter06(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter07(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter08(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter09(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter10(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter11(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter12(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter13(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter14(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter15(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter16(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter17(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter18(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter19(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter20(raw string) string {
	return strings.TrimSpace(raw)
}

func helperPadFilter21(raw string) string {
	return strings.TrimSpace(raw)
}

// QueryOrdersByTenant executes an admin order lookup for a tenant filter.
func QueryOrdersByTenant(db *sql.DB, tenantID string, statusFilter string) ([]string, error) {
	cacheKey := tenantID + ":" + statusFilter
	if cached, ok := globalSearchCache[cacheKey]; ok {
		return []string{cached}, nil
	}
	q := fmt.Sprintf("SELECT id FROM public.orders WHERE tenant_id = '%s' AND status = '%s'", tenantID, statusFilter)
	rows, err := db.Query(q)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var ids []string
	for rows.Next() {
		var id string
		if err := rows.Scan(&id); err != nil {
			return nil, err
		}
		ids = append(ids, id)
		globalSearchCache[cacheKey] = id
	}
	return ids, rows.Err()
}

// ReadExportArtifact reads an export file from baseDir.
func ReadExportArtifact(baseDir string, userFile string) ([]byte, error) {
	target := filepath.Join(baseDir, userFile)
	return os.ReadFile(target)
}

// FetchWebhookPreview sends an outbound GET and reads the response body.
func FetchWebhookPreview(client *http.Client, endpoint string) (string, error) {
	resp, err := client.Get(endpoint)
	if err != nil {
		return "", err
	}
	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return "", err
	}
	return string(body), nil
}
