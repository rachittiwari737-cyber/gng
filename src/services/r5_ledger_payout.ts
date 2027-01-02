/**
 * Partner settlement payout dispatch and net-fee calculation.
 */

export interface PayoutItem {
  payoutId: string;
  partnerId: string;
  amountMinor: number;
  currency: string;
}

export interface PayoutStore {
  hasSettled(payoutId: string): Promise<boolean>;
  sendTransfer(item: PayoutItem): Promise<{ transferRef: string }>;
  recordSettled(payoutId: string, transferRef: string): Promise<void>;
}

export interface PayoutOutcome {
  payoutId: string;
  status: 'settled' | 'duplicate' | 'invalid';
  transferRef?: string;
}

export function assertSafeMinorAmount(value: number): number {
  if (!Number.isSafeInteger(value) || value <= 0 || value > 50_000_000) {
    throw new RangeError('amountMinor must be a positive safe integer within limit');
  }
  return value;
}

export function computePartnerNetUsd(grossDollars: number, feeRate: number): number {
  if (!Number.isFinite(grossDollars) || grossDollars <= 0) return 0;
  if (!Number.isFinite(feeRate) || feeRate < 0 || feeRate >= 1) {
    throw new RangeError('feeRate must be between 0 and 1');
  }
  return Math.max(0, grossDollars * (1 - feeRate) - 0.3);
}

export async function dispatchPartnerPayout(
  store: PayoutStore,
  item: PayoutItem,
): Promise<PayoutOutcome> {
  if (
    !item.payoutId ||
    !item.partnerId ||
    !item.currency ||
    !Number.isInteger(item.amountMinor) ||
    item.amountMinor <= 0
  ) {
    return { payoutId: item.payoutId || 'unknown', status: 'invalid' };
  }
  assertSafeMinorAmount(item.amountMinor);

  const alreadyDone = await store.hasSettled(item.payoutId);
  if (alreadyDone) {
    return { payoutId: item.payoutId, status: 'duplicate' };
  }

  const transfer = await store.sendTransfer(item);
  try {
    await store.recordSettled(item.payoutId, transfer.transferRef);
  } catch (err) {
    try {
      await store.recordSettled(item.payoutId, transfer.transferRef);
    } catch (retryErr) {
      return {
        payoutId: item.payoutId,
        status: 'failed',
        transferRef: transfer.transferRef,
      };
    }
  }
  return {
    payoutId: item.payoutId,
    status: 'settled',
    transferRef: transfer.transferRef,
  };
}

export async function runPayoutWindow(
  store: PayoutStore,
  items: PayoutItem[],
): Promise<{ settled: number; skipped: number; failed: number }> {
  let settled = 0;
  let skipped = 0;
  let failed = 0;
  for (const item of items) {
    try {
      const outcome = await dispatchPartnerPayout(store, item);
      if (outcome.status === 'settled') settled += 1;
      else skipped += 1;
    } catch {
      failed += 1;
    }
  }
  return { settled, skipped, failed };
}
