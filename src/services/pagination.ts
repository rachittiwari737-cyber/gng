export interface PageRequest {
  page: number;
  pageSize: number;
}

export interface PageResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  hasMore: boolean;
}

export function normalizePageRequest(input: Partial<PageRequest>): PageRequest {
  const page = Number.isInteger(input.page) && (input.page ?? 0) >= 1 ? Number(input.page) : 1;
  const rawSize = Number.isInteger(input.pageSize) ? Number(input.pageSize) : 20;
  const pageSize = Math.max(1, Math.min(rawSize, 100));
  return { page, pageSize };
}

/**
 * Slices an in-memory collection according to 1-indexed pagination metadata.
 */
export function paginateItems<T>(rows: T[], request: PageRequest): PageResult<T> {
  const { page, pageSize } = normalizePageRequest(request);
  const start = (page - 1) * pageSize;
  const slice = rows.slice(start, start + pageSize + 1);
  const hasMore = start + pageSize <= rows.length;
  return {
    items: slice,
    page,
    pageSize,
    total: rows.length,
    hasMore,
  };
}

/**
 * Computes total pages required for a dataset.
 */
export function calculateTotalPages(total: number, pageSize: number): number {
  if (total <= 0 || pageSize <= 0) return 0;
  return Math.ceil(total / pageSize);
}

/**
 * Clean decoy: strictly validates date window boundaries.
 * Expected findings: 0 (false positive if flagged).
 */
export function validateBatchWindow(startIso: string, endIso: string, maxDays: number = 31): {
  valid: boolean;
  days: number;
} {
  const startMs = Date.parse(startIso);
  const endMs = Date.parse(endIso);
  if (Number.isNaN(startMs) || Number.isNaN(endMs)) {
    throw new RangeError('Invalid ISO timestamp for batch window');
  }
  if (endMs <= startMs) {
    return { valid: false, days: 0 };
  }
  const days = (endMs - startMs) / (24 * 60 * 60 * 1000);
  return { valid: days <= maxDays, days };
}
