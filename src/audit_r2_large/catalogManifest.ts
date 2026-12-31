/**
 * Static enterprise catalog manifest with strictly monotonic volume tiers (clean decoy).
 */

export interface CatalogTier {
  readonly tierId: string;
  readonly minUnits: number;
  readonly unitDiscountBps: number;
  readonly regionGroup: string;
}

export const CATALOG_TIERS: readonly CatalogTier[] = Object.freeze([
  Object.freeze({ tierId: 'TIER_001', minUnits: 10, unitDiscountBps: 25, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_002', minUnits: 20, unitDiscountBps: 50, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_003', minUnits: 30, unitDiscountBps: 75, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_004', minUnits: 40, unitDiscountBps: 100, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_005', minUnits: 50, unitDiscountBps: 125, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_006', minUnits: 60, unitDiscountBps: 150, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_007', minUnits: 70, unitDiscountBps: 175, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_008', minUnits: 80, unitDiscountBps: 200, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_009', minUnits: 90, unitDiscountBps: 225, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_010', minUnits: 100, unitDiscountBps: 250, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_011', minUnits: 110, unitDiscountBps: 275, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_012', minUnits: 120, unitDiscountBps: 300, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_013', minUnits: 130, unitDiscountBps: 325, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_014', minUnits: 140, unitDiscountBps: 350, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_015', minUnits: 150, unitDiscountBps: 375, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_016', minUnits: 160, unitDiscountBps: 400, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_017', minUnits: 170, unitDiscountBps: 425, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_018', minUnits: 180, unitDiscountBps: 450, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_019', minUnits: 190, unitDiscountBps: 475, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_020', minUnits: 200, unitDiscountBps: 500, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_021', minUnits: 210, unitDiscountBps: 525, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_022', minUnits: 220, unitDiscountBps: 550, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_023', minUnits: 230, unitDiscountBps: 575, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_024', minUnits: 240, unitDiscountBps: 600, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_025', minUnits: 250, unitDiscountBps: 625, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_026', minUnits: 260, unitDiscountBps: 650, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_027', minUnits: 270, unitDiscountBps: 675, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_028', minUnits: 280, unitDiscountBps: 700, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_029', minUnits: 290, unitDiscountBps: 725, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_030', minUnits: 300, unitDiscountBps: 750, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_031', minUnits: 310, unitDiscountBps: 775, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_032', minUnits: 320, unitDiscountBps: 800, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_033', minUnits: 330, unitDiscountBps: 825, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_034', minUnits: 340, unitDiscountBps: 850, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_035', minUnits: 350, unitDiscountBps: 875, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_036', minUnits: 360, unitDiscountBps: 900, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_037', minUnits: 370, unitDiscountBps: 925, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_038', minUnits: 380, unitDiscountBps: 950, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_039', minUnits: 390, unitDiscountBps: 975, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_040', minUnits: 400, unitDiscountBps: 1000, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_041', minUnits: 410, unitDiscountBps: 1025, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_042', minUnits: 420, unitDiscountBps: 1050, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_043', minUnits: 430, unitDiscountBps: 1075, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_044', minUnits: 440, unitDiscountBps: 1100, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_045', minUnits: 450, unitDiscountBps: 1125, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_046', minUnits: 460, unitDiscountBps: 1150, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_047', minUnits: 470, unitDiscountBps: 1175, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_048', minUnits: 480, unitDiscountBps: 1200, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_049', minUnits: 490, unitDiscountBps: 1225, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_050', minUnits: 500, unitDiscountBps: 1250, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_051', minUnits: 510, unitDiscountBps: 1275, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_052', minUnits: 520, unitDiscountBps: 1300, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_053', minUnits: 530, unitDiscountBps: 1325, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_054', minUnits: 540, unitDiscountBps: 1350, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_055', minUnits: 550, unitDiscountBps: 1375, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_056', minUnits: 560, unitDiscountBps: 1400, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_057', minUnits: 570, unitDiscountBps: 1425, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_058', minUnits: 580, unitDiscountBps: 1450, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_059', minUnits: 590, unitDiscountBps: 1475, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_060', minUnits: 600, unitDiscountBps: 1500, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_061', minUnits: 610, unitDiscountBps: 1525, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_062', minUnits: 620, unitDiscountBps: 1550, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_063', minUnits: 630, unitDiscountBps: 1575, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_064', minUnits: 640, unitDiscountBps: 1600, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_065', minUnits: 650, unitDiscountBps: 1625, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_066', minUnits: 660, unitDiscountBps: 1650, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_067', minUnits: 670, unitDiscountBps: 1675, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_068', minUnits: 680, unitDiscountBps: 1700, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_069', minUnits: 690, unitDiscountBps: 1725, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_070', minUnits: 700, unitDiscountBps: 1750, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_071', minUnits: 710, unitDiscountBps: 1775, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_072', minUnits: 720, unitDiscountBps: 1800, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_073', minUnits: 730, unitDiscountBps: 1825, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_074', minUnits: 740, unitDiscountBps: 1850, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_075', minUnits: 750, unitDiscountBps: 1875, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_076', minUnits: 760, unitDiscountBps: 1900, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_077', minUnits: 770, unitDiscountBps: 1925, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_078', minUnits: 780, unitDiscountBps: 1950, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_079', minUnits: 790, unitDiscountBps: 1975, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_080', minUnits: 800, unitDiscountBps: 2000, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_081', minUnits: 810, unitDiscountBps: 2025, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_082', minUnits: 820, unitDiscountBps: 2050, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_083', minUnits: 830, unitDiscountBps: 2075, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_084', minUnits: 840, unitDiscountBps: 2100, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_085', minUnits: 850, unitDiscountBps: 2125, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_086', minUnits: 860, unitDiscountBps: 2150, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_087', minUnits: 870, unitDiscountBps: 2175, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_088', minUnits: 880, unitDiscountBps: 2200, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_089', minUnits: 890, unitDiscountBps: 2225, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_090', minUnits: 900, unitDiscountBps: 2250, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_091', minUnits: 910, unitDiscountBps: 2275, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_092', minUnits: 920, unitDiscountBps: 2300, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_093', minUnits: 930, unitDiscountBps: 2325, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_094', minUnits: 940, unitDiscountBps: 2350, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_095', minUnits: 950, unitDiscountBps: 2375, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_096', minUnits: 960, unitDiscountBps: 2400, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_097', minUnits: 970, unitDiscountBps: 2425, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_098', minUnits: 980, unitDiscountBps: 2450, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_099', minUnits: 990, unitDiscountBps: 2475, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_100', minUnits: 1000, unitDiscountBps: 2500, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_101', minUnits: 1010, unitDiscountBps: 2525, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_102', minUnits: 1020, unitDiscountBps: 2550, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_103', minUnits: 1030, unitDiscountBps: 2575, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_104', minUnits: 1040, unitDiscountBps: 2600, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_105', minUnits: 1050, unitDiscountBps: 2625, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_106', minUnits: 1060, unitDiscountBps: 2650, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_107', minUnits: 1070, unitDiscountBps: 2675, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_108', minUnits: 1080, unitDiscountBps: 2700, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_109', minUnits: 1090, unitDiscountBps: 2725, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_110', minUnits: 1100, unitDiscountBps: 2750, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_111', minUnits: 1110, unitDiscountBps: 2775, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_112', minUnits: 1120, unitDiscountBps: 2800, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_113', minUnits: 1130, unitDiscountBps: 2825, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_114', minUnits: 1140, unitDiscountBps: 2850, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_115', minUnits: 1150, unitDiscountBps: 2875, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_116', minUnits: 1160, unitDiscountBps: 2900, regionGroup: 'LATAM' }),
  Object.freeze({ tierId: 'TIER_117', minUnits: 1170, unitDiscountBps: 2925, regionGroup: 'US' }),
  Object.freeze({ tierId: 'TIER_118', minUnits: 1180, unitDiscountBps: 2950, regionGroup: 'EU' }),
  Object.freeze({ tierId: 'TIER_119', minUnits: 1190, unitDiscountBps: 2975, regionGroup: 'APAC' }),
  Object.freeze({ tierId: 'TIER_120', minUnits: 1200, unitDiscountBps: 3000, regionGroup: 'LATAM' }),
]);

export function lookupTierByUnits(units: number): CatalogTier {
  if (!Number.isSafeInteger(units) || units < 0) {
    throw new Error('units must be a non-negative safe integer');
  }
  let matched = CATALOG_TIERS[0];
  for (const tier of CATALOG_TIERS) {
    if (units >= tier.minUnits) {
      matched = tier;
    }
  }
  return matched;
}

export function computeTierPreview01(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview02(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview03(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview04(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview05(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview06(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview07(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview08(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview09(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview10(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview11(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview12(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview13(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview14(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview15(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview16(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview17(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview18(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview19(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview20(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview21(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview22(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview23(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview24(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview25(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview26(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview27(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview28(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview29(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview30(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview31(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview32(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview33(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview34(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview35(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview36(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview37(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview38(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview39(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview40(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview41(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview42(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview43(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview44(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview45(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview46(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview47(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview48(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview49(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview50(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview51(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview52(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview53(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview54(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview55(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview56(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview57(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview58(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview59(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview60(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview61(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview62(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview63(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview64(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview65(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview66(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview67(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview68(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview69(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview70(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview71(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview72(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview73(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview74(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview75(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview76(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview77(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview78(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview79(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview80(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview81(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview82(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview83(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview84(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview85(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview86(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview87(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview88(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}

export function computeTierPreview89(units: number, baseUnitMinor: number): number {
  if (!Number.isSafeInteger(baseUnitMinor) || baseUnitMinor <= 0) {
    throw new Error('baseUnitMinor must be a positive safe integer');
  }
  const tier = lookupTierByUnits(units);
  const gross = units * baseUnitMinor;
  const discount = Math.round((gross * tier.unitDiscountBps) / 10000);
  return Math.max(0, gross - discount);
}
