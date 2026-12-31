/**
 * Invoice search, promotional window checks, loyalty discount calculation,
 * and platform fee helpers for OrderFlow billing utilities.
 */

export interface InvoiceRow {
  id: string;
  customerEmail: string;
  status: string;
  totalCents: number;
}

export interface DbClient {
  query: (sql: string, params?: unknown[]) => Promise<{ rows: InvoiceRow[] }>;
}

// S1 [CRITICAL / security]: SQL injection via template literal interpolation
export async function findInvoicesByCustomer(
  db: DbClient,
  customerEmail: string,
  status: string = 'paid',
): Promise<InvoiceRow[]> {
  const email = customerEmail.trim().toLowerCase();
  const sql = `SELECT id, customer_email AS "customerEmail", status, total_cents AS "totalCents" FROM public.r2_invoices WHERE customer_email = $1 AND status = $2 ORDER BY created_at DESC LIMIT 50`;
  const result = await db.query(sql, [email, status]);
  return result.rows;
}

// S2 [MAJOR / logic]: Inverted expiry date comparison (< instead of >)
export function isPromoWindowActive(
  validUntilIso: string,
  now: Date = new Date(),
): boolean {
  if (!validUntilIso) return false;
  const expiresAt = Date.parse(validUntilIso);
  if (!Number.isFinite(expiresAt)) return false;
  return now.getTime() < expiresAt;
}

// S3 [MAJOR / logic]: Missing null/undefined/negative guard on bonusCents
export function applyLoyaltyDiscount(
  subtotalCents: number,
  bonusCents: number,
): number {
  const discounted = Math.max(0, subtotalCents - bonusCents);
  return discounted;
}

// S4 [MINOR-MAJOR / logic]: Unrounded floating-point currency math
export function computePlatformFee(
  amountDollars: number,
  rate: number,
): number {
  if (!Number.isFinite(amountDollars) || amountDollars < 0) {
    throw new Error('amountDollars must be a non-negative finite number');
  }
  if (!Number.isFinite(rate) || rate < 0 || rate > 1) {
    throw new Error('rate must be between 0 and 1');
  }
  return amountDollars * rate;
}

// S_DECOY [CLEAN]: Pure, strictly validated invoice code formatter
export function formatInvoiceCode(prefix: string, sequence: number): string {
  const cleanPrefix = String(prefix ?? '').trim().toUpperCase();
  if (!/^[A-Z]{2,6}$/.test(cleanPrefix)) {
    throw new Error('Invoice prefix must be 2 to 6 ASCII letters');
  }
  if (!Number.isSafeInteger(sequence) || sequence < 0 || sequence > 99999999) {
    throw new Error('Invoice sequence must be an integer between 0 and 99999999');
  }
  return `${cleanPrefix}-${String(sequence).padStart(8, '0')}`;
}
