/**
 * Clean date-range validation helpers (M_DECOY_2).
 */

export interface DateRange {
  startMs: number;
  endMs: number;
  spanDays: number;
}

const MS_PER_DAY = 86_400_000;

export function parseStrictDateRange(
  startIso: string,
  endIso: string,
  maxDays: number = 365,
): DateRange {
  if (typeof startIso !== 'string' || typeof endIso !== 'string') {
    throw new Error('Date boundaries must be ISO strings');
  }
  if (!Number.isSafeInteger(maxDays) || maxDays <= 0 || maxDays > 3660) {
    throw new Error('maxDays must be a positive integer up to 3660');
  }
  const startMs = Date.parse(startIso);
  const endMs = Date.parse(endIso);
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs)) {
    throw new Error('Invalid ISO date boundary');
  }
  if (startMs > endMs) {
    throw new Error('Start date must not exceed end date');
  }
  const spanDays = (endMs - startMs) / MS_PER_DAY;
  if (spanDays > maxDays) {
    throw new Error(`Date range exceeds maximum of ${maxDays} days`);
  }
  return { startMs, endMs, spanDays };
}

export function isTimestampWithinRange(tsMs: number, range: DateRange): boolean {
  if (!Number.isFinite(tsMs)) return false;
  return tsMs >= range.startMs && tsMs <= range.endMs;
}
