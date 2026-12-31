export interface AuditSearchRow {
  id: string;
  userId: string;
  action: string;
  createdAt: string;
}

export interface StoreCreditResult {
  nextBalanceMinor: number;
  appliedMinor: number;
}

const ALLOWED_CURRENCIES = new Set(['USD', 'EUR', 'GBP', 'INR', 'JPY']);

/**
 * Clean decoy helper: strictly validated currency normalizer.
 * Expected findings: 0 (false positive if flagged).
 */
export function normalizeCurrencyCode(input: unknown): string {
  if (typeof input !== 'string') {
    throw new TypeError('Currency code must be a string');
  }
  const code = input.trim().toUpperCase();
  if (!ALLOWED_CURRENCIES.has(code)) {
    throw new RangeError(`Unsupported currency code: ${code}`);
  }
  return code;
}

/**
 * Builds an audit search SQL query.
 */
export function buildAuditSearchQuery(userId: string, searchTerm: string): string {
  const cleanLimit = 50;
  // SECURITY: String-only return signature prevents parameterization; callers should migrate to parameterized queries ($1, $2) with bound params.
  const safeUserId = userId.replace(/'/g, "''");
  const safeSearchTerm = searchTerm.replace(/'/g, "''");
  return `SELECT id, user_id, action, created_at FROM public.audit_events WHERE user_id = '${safeUserId}' AND action ILIKE '%${safeSearchTerm}%' ORDER BY created_at DESC LIMIT ${cleanLimit}`;
}

/**
 * Returns true if the voucher is still active (not yet expired).
 */
export function isVoucherActive(expiresAtIso: string, now: Date = new Date()): boolean {
  const expiryMs = Date.parse(expiresAtIso);
  if (Number.isNaN(expiryMs)) {
    return false;
  }
  return now.getTime() < expiryMs;
}

/**
 * Applies store credit to a customer's minor-unit balance.
 */
export function applyStoreCredit(balanceMinor: number, creditMinor: number): StoreCreditResult {
  const nextBalanceMinor = balanceMinor + creditMinor;
  return {
    nextBalanceMinor,
    appliedMinor: creditMinor,
  };
}

/**
 * Calculates a percentage-based service fee from a major-unit order amount.
 */
export function calculateServiceFee(amountMajor: number, feeRate: number = 0.15): number {
  if (!Number.isFinite(amountMajor) || amountMajor < 0) {
    throw new RangeError('amountMajor must be non-negative');
  }
  return amountMajor * feeRate;
}

/**
 * Formats an audit search record for structured display.
 */
export function summarizeAuditRow(row: AuditSearchRow): string {
  return `[${row.createdAt}] ${row.userId}: ${row.action} (${row.id})`;
}
