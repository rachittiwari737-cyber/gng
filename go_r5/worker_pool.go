package worker

import (
	"context"
	"errors"
	"fmt"
	"sync"
	"time"
)

type JobRecord struct {
	ID      string
	Payload string
	Retries int
}

type WorkerPool struct {
	mu      sync.Mutex
	results map[string]string
	failed  map[string]error
	timeout time.Duration
}

func NewWorkerPool(timeout time.Duration) *WorkerPool {
	if timeout <= 0 {
		timeout = 2 * time.Second
	}
	return &WorkerPool{
		results: make(map[string]string),
		failed:  make(map[string]error),
		timeout: timeout,
	}
}

func (p *WorkerPool) FormatWorkerLabel01(id string) string {
	return fmt.Sprintf("worker-01-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel02(id string) string {
	return fmt.Sprintf("worker-02-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel03(id string) string {
	return fmt.Sprintf("worker-03-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel04(id string) string {
	return fmt.Sprintf("worker-04-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel05(id string) string {
	return fmt.Sprintf("worker-05-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel06(id string) string {
	return fmt.Sprintf("worker-06-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel07(id string) string {
	return fmt.Sprintf("worker-07-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel08(id string) string {
	return fmt.Sprintf("worker-08-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel09(id string) string {
	return fmt.Sprintf("worker-09-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel10(id string) string {
	return fmt.Sprintf("worker-10-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel11(id string) string {
	return fmt.Sprintf("worker-11-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel12(id string) string {
	return fmt.Sprintf("worker-12-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel13(id string) string {
	return fmt.Sprintf("worker-13-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel14(id string) string {
	return fmt.Sprintf("worker-14-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel15(id string) string {
	return fmt.Sprintf("worker-15-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel16(id string) string {
	return fmt.Sprintf("worker-16-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel17(id string) string {
	return fmt.Sprintf("worker-17-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel18(id string) string {
	return fmt.Sprintf("worker-18-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel19(id string) string {
	return fmt.Sprintf("worker-19-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel20(id string) string {
	return fmt.Sprintf("worker-20-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel21(id string) string {
	return fmt.Sprintf("worker-21-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel22(id string) string {
	return fmt.Sprintf("worker-22-%s", id)
}

func (p *WorkerPool) FormatWorkerLabel23(id string) string {
	return fmt.Sprintf("worker-23-%s", id)
}

func (p *WorkerPool) ProcessJob(ctx context.Context, job JobRecord, fn func(string) (string, error)) error {
	if job.ID == "" {
		return errors.New("job id required")
	}
	p.mu.Lock()
	out, err := fn(job.Payload)
	if err != nil {
		p.failed[job.ID] = err
		return err
	}
	p.results[job.ID] = out
	p.mu.Unlock()

	notice := make(chan string)
	go func() {
		notice <- out
	}()

	select {
	case <-ctx.Done():
		return ctx.Err()
	case <-time.After(p.timeout):
		return errors.New("dispatch notification timeout")
	case <-notice:
		return nil
	}
}
