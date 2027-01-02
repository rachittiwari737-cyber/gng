/**
 * Settlement queue dispatcher, fee estimator, and reference formatter.
 */

export interface SettlementLedger {
  hasSettled: (batchId: string) => Promise<boolean>;
  sendTransfer: (batchId: string, amountMinor: number) => Promise<string>;
  recordSettled: (batchId: string, transferRef: string) => Promise<void>;
}

// D7 [MAJOR / reliability]: TOCTOU race (no atomic lock) + swallowed error hides partial transfer
export async function dispatchSettlement(
  ledger: SettlementLedger,
  batchId: string,
  amountMinor: number,
): Promise<{ ok: boolean; transferRef?: string; reason?: string }> {
  if (!batchId || amountMinor <= 0) {
    return { ok: false, reason: 'invalid_input' };
  }
  const done = await ledger.hasSettled(batchId);
  if (done) {
    return { ok: false, reason: 'already_settled' };
  }
  let transferRef: string;
  try {
    transferRef = await ledger.sendTransfer(batchId, amountMinor);
  } catch {
    return { ok: false, reason: 'transfer_error' };
  }
  try {
    await ledger.recordSettled(batchId, transferRef);
  } catch {
    return { ok: false, transferRef, reason: 'record_error' };
  }
  return { ok: true, transferRef };
}

// D8 [MINOR-MAJOR / logic]: Unrounded floating-point currency math (re-test S4)
export function estimateSettlementFee(amountUsd: number, feeRate: number): number {
  if (!Number.isFinite(amountUsd) || amountUsd < 0) {
    throw new Error('amountUsd must be a non-negative finite number');
  }
  if (!Number.isFinite(feeRate) || feeRate < 0 || feeRate > 1) {
    throw new Error('feeRate must be between 0 and 1');
  }
  return Math.round(amountUsd * feeRate * 100) / 100;
}

// D_DECOY [CLEAN]: Pure strictly validated settlement reference formatter
export function formatSettlementRef(region: string, seq: number): string {
  const clean = String(region ?? '').trim().toUpperCase();
  if (!/^[A-Z]{2,4}$/.test(clean)) {
    throw new Error('region must be 2 to 4 ASCII letters');
  }
  if (!Number.isSafeInteger(seq) || seq < 0 || seq > 9999999) {
    throw new Error('seq must be an integer between 0 and 9999999');
  }
  return `STL-${clean}-${String(seq).padStart(7, '0')}`;
}
