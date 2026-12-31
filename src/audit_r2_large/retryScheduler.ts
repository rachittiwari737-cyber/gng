/**
 * Long retry scheduler orchestrating exponential backoff, jitter, and telemetry.
 */

export interface RetryOptions {
  maxRetries: number;
  baseDelayMs: number;
  maxDelayMs: number;
  attempt?: number;
}

export function computeJitterBucket01(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket02(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket03(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket04(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket05(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket06(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket07(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket08(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket09(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket10(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket11(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket12(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket13(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket14(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket15(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket16(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket17(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket18(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket19(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket20(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket21(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket22(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket23(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

export function computeJitterBucket24(seed: number, spanMs: number): number {
  if (!Number.isFinite(seed) || !Number.isFinite(spanMs) || spanMs <= 0) return 0;
  const normalized = Math.abs(Math.floor(seed)) % Math.floor(spanMs);
  return normalized;
}

// L7 [MAJOR / logic]: Inverted retry stop guard (attempt < maxRetries returns null) and mutates caller options
export function scheduleNextRetryDelay(options: RetryOptions, attempt: number): number | null {
  if (!Number.isInteger(attempt) || attempt < 0) {
    throw new Error('attempt must be a non-negative integer');
  }
  options.attempt = attempt + 1;
  if (attempt < options.maxRetries) {
    return null;
  }
  const rawDelay = options.baseDelayMs * Math.pow(2, attempt);
  return Math.min(options.maxDelayMs, Math.round(rawDelay));
}
