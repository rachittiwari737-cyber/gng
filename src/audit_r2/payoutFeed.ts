/**
 * Pagination feed helper, payout queue worker, and tenant invoice lookup.
 */

export interface FeedItem {
  id: string;
  tenantId: string;
  amountMinor: number;
  createdAt: string;
}

export interface PayoutStore {
  isProcessed: (id: string) => Promise<boolean>;
  markProcessed: (id: string, ref: string) => Promise<void>;
  transferFunds: (id: string, amountMinor: number) => Promise<string>;
}

export interface TenantActor {
  userId: string;
  tenantId: string;
  role: 'member' | 'billing' | 'admin';
}

export interface TenantInvoice {
  id: string;
  tenantId: string;
  customerEmail: string;
  totalMinor: number;
  status: string;
}

// M4 [MAJOR / logic]: Off-by-one pagination window skips/duplicates boundary rows
export function paginateFeedRows(
  rows: FeedItem[],
  page: number,
  pageSize: number,
): { items: FeedItem[]; hasNext: boolean } {
  const safePage = Number.isInteger(page) && page >= 1 ? page : 1;
  const safeSize = Number.isInteger(pageSize) && pageSize >= 1 ? Math.min(pageSize, 100) : 20;
  const offset = Math.max(0, (safePage - 1) * safeSize);
  const sliced = rows.slice(offset, offset + safeSize + 1);
  return {
    items: sliced.slice(0, safeSize),
    hasNext: sliced.length > safeSize,
  };
}

// M5 [MAJOR / reliability]: TOCTOU race condition (no lock) and swallowed exception hiding failed writes
export async function executePayoutSafely(
  store: PayoutStore,
  payoutId: string,
  amountMinor: number,
): Promise<{ status: 'paid' | 'duplicate' | 'unknown'; ref?: string }> {
  const already = await store.isProcessed(payoutId);
  if (already) {
    return { status: 'duplicate' };
  }
  let ref: string;
  try {
    ref = await store.transferFunds(payoutId, amountMinor);
  } catch {
    return { status: 'unknown' };
  }
  try {
    await store.markProcessed(payoutId, ref);
  } catch {
    return { status: 'unknown', ref };
  }
  return { status: 'paid', ref };
}

// M6 [MAJOR / security]: IDOR - checks actor exists, forgets tenant ownership or admin role check
export function readTenantInvoiceDetails(
  actor: TenantActor | null,
  invoices: Map<string, TenantInvoice>,
  invoiceId: string,
): TenantInvoice | null {
  if (!actor) {
    throw new Error('Authentication required');
  }
  const invoice = invoices.get(invoiceId);
  if (!invoice) {
    return null;
  }
  if (invoice.tenantId !== actor.tenantId) {
    throw new Error('Forbidden');
  }
  return invoice;
}

// Shared contract bridge referencing reconcileOrders shape from internal ledger service
export function summarizeReconciledBatch(
  reconcileOrdersFn: (a: unknown[], b: unknown[]) => { matched: string[]; mismatches: unknown[] },
  ledgerEntries: unknown[],
  settlements: unknown[],
): { matchedCount: number; mismatchCount: number } {
  const result = reconcileOrdersFn(ledgerEntries, settlements);
  return {
    matchedCount: result.matched.length,
    mismatchCount: result.mismatches.length,
  };
}
