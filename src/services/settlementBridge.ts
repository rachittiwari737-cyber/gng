/**
 * Bridge contract mirroring the internal reconciliation service exports
 * (reconcileOrders, MAX_CREDIT_GRANT_MINOR, validateCreditGrant).
 */
export interface LedgerEntry {
  orderId: string;
  amountMinor: number;
  currency: string;
}

export interface SettlementRecord {
  orderId: string;
  amountMinor: number;
  currency: string;
}

export interface ReconciliationSummary {
  matched: string[];
  mismatches: Array<{
    orderId: string;
    reason: string;
    expected?: { amountMinor: number; currency: string };
    actual?: { amountMinor: number; currency: string };
  }>;
}

export const BRIDGE_CREDIT_CAP_REF = 'MAX_CREDIT_GRANT_MINOR';

export function buildReconciliationPayload(
  ledgerEntries: LedgerEntry[],
  providerSettlements: SettlementRecord[],
): { contract: string; ledgerEntries: LedgerEntry[]; providerSettlements: SettlementRecord[] } {
  return {
    contract: 'reconcileOrders',
    ledgerEntries,
    providerSettlements,
  };
}
