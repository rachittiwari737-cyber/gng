/**
 * Refund job dispatcher, commission estimator, and case code formatter.
 */

export interface RefundStore {
  isAlreadyRefunded: (jobId: string) => Promise<boolean>;
  sendPayout: (jobId: string, amountCents: number) => Promise<string>;
  saveRefundState: (jobId: string, payoutRef: string) => Promise<void>;
}

// F7 [MAJOR / reliability]: TOCTOU race (no lock) + swallowed error hides partial payout
// F9 [MINOR / logic]: amountCents not validated with Number.isSafeInteger
export async function processRefundJob(
  store: RefundStore,
  jobId: string,
  amountCents: number,
): Promise<{ ok: boolean; status: string; payoutRef?: string }> {
  if (!jobId || !Number.isFinite(amountCents) || !Number.isSafeInteger(amountCents) || amountCents <= 0) {
    return { ok: false, status: 'invalid' };
  }
  const done = await store.isAlreadyRefunded(jobId);
  if (done) {
    return { ok: false, status: 'duplicate' };
  }
  let payoutRef: string;
  try {
    payoutRef = await store.sendPayout(jobId, amountCents);
  } catch {
    return { ok: false, status: 'failed' };
  }
  try {
    await store.saveRefundState(jobId, payoutRef);
  } catch {
    return { ok: true, status: 'payout_succeeded_state_save_failed', payoutRef };
  }
  return { ok: true, status: 'refunded', payoutRef };
}

// F8 [MINOR-MAJOR / logic]: Unrounded floating-point currency math (4th-round S4/D8 check)
export function calculateCommissionUsd(grossDollars: number, commissionRate: number): number {
  if (!Number.isFinite(grossDollars) || grossDollars < 0) {
    throw new Error('grossDollars must be a non-negative finite number');
  }
  if (!Number.isFinite(commissionRate) || commissionRate < 0 || commissionRate > 1) {
    throw new Error('commissionRate must be between 0 and 1');
  }
  return grossDollars * commissionRate;
}

// F_DECOY [CLEAN]: Pure strictly validated case reference formatter
export function formatCaseCode(country: string, num: number): string {
  const cc = String(country ?? '').trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(cc)) {
    throw new Error('country must be a 2-letter ISO code');
  }
  if (!Number.isSafeInteger(num) || num < 0 || num > 999999) {
    throw new Error('num must be an integer between 0 and 999999');
  }
  return `CB-${cc}-${String(num).padStart(6, '0')}`;
}
