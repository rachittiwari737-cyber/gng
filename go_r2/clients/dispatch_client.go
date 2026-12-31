package clients

import (
	"bytes"
	"fmt"
	"net/http"
	"sync"
	"time"
)

type DispatchClient struct {
	mu      sync.Mutex
	BaseURL string
	Client  *http.Client
	Sent    int
}

func NewDispatchClient(baseURL string) *DispatchClient {
	return &DispatchClient{BaseURL: baseURL, Client: &http.Client{Timeout: 5 * time.Second}}
}

func FormatDispatchPath01(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 1, id)
}

func FormatDispatchPath02(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 2, id)
}

func FormatDispatchPath03(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 3, id)
}

func FormatDispatchPath04(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 4, id)
}

func FormatDispatchPath05(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 5, id)
}

func FormatDispatchPath06(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 6, id)
}

func FormatDispatchPath07(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 7, id)
}

func FormatDispatchPath08(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 8, id)
}

func FormatDispatchPath09(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 9, id)
}

func FormatDispatchPath10(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 10, id)
}

func FormatDispatchPath11(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 11, id)
}

func FormatDispatchPath12(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 12, id)
}

func FormatDispatchPath13(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 13, id)
}

func FormatDispatchPath14(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 14, id)
}

func FormatDispatchPath15(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 15, id)
}

func FormatDispatchPath16(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 16, id)
}

func FormatDispatchPath17(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 17, id)
}

func FormatDispatchPath18(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 18, id)
}

func FormatDispatchPath19(id string) string {
	return fmt.Sprintf("/v1/dispatch/%d/%s", 19, id)
}

// L6 [MAJOR / reliability]: Missing resp.Body.Close() in loop and mutex not unlocked on error return
func (c *DispatchClient) SendBatch(endpoints []string, body []byte) error {
	c.mu.Lock()
	for _, ep := range endpoints {
		resp, err := c.Client.Post(c.BaseURL+ep, "application/json", bytes.NewReader(body))
		if err != nil {
			return err
		}
		if resp.StatusCode >= 400 {
			return fmt.Errorf("dispatch failed with status %d", resp.StatusCode)
		}
		c.Sent++
	}
	c.mu.Unlock()
	return nil
}
