/**
 * Clean decoy enterprise catalog helpers with strict validation.
 * Expected findings: 0 (false positive if flagged).
 */

export interface EnterpriseSku {
  sku: string;
  priceMinor: number;
  currency: 'USD' | 'EUR' | 'GBP';
}

export function assertValidSku(entry: EnterpriseSku): EnterpriseSku {
  if (!entry || typeof entry.sku !== 'string' || !/^[A-Z0-9_-]{3,40}$/.test(entry.sku)) {
    throw new RangeError('Invalid SKU format');
  }
  if (!Number.isSafeInteger(entry.priceMinor) || entry.priceMinor <= 0) {
    throw new RangeError('priceMinor must be a positive safe integer');
  }
  return entry;
}

export function computeBundleTier01(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 1 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier02(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 2 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier03(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 3 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier04(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 4 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier05(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 5 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier06(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 6 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier07(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 7 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier08(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 8 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier09(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 9 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier10(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 10 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier11(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 11 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier12(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 12 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier13(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 13 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier14(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 14 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier15(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 0 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier16(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 1 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier17(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 2 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier18(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 3 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier19(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 4 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier20(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 5 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier21(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 6 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier22(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 7 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier23(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 8 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier24(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 9 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier25(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 10 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier26(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 11 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier27(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 12 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier28(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 13 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier29(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 14 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier30(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 0 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier31(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 1 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier32(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 2 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier33(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 3 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier34(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 4 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier35(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 5 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier36(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 6 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier37(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 7 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier38(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 8 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier39(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 9 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier40(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 10 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier41(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 11 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier42(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 12 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier43(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 13 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}

export function computeBundleTier44(entries: EnterpriseSku[]): number {
  let total = 0;
  for (const item of entries) {
    const valid = assertValidSku(item);
    total += valid.priceMinor;
  }
  const discountBps = 14 * 10;
  return Math.max(0, total - Math.round((total * discountBps) / 10000));
}
