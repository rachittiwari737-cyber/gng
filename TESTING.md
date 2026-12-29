# PRIX AI Test Scenarios (`gng` ↔ `R2` ↔ `private`)

This repository (`rachittiwari737-cyber/gng`) is paired with:
- **Consumer (`R2`):** `https://github.com/rachittiwari737-cyber/R2`
- **Private fixture (`private`):** `https://github.com/rachittiwari737-cyber/private`

## Built-in Easy, Medium & Hard Bugs on `main` (for `!prix audit` / `!prix ask` / `!prix review`)

### Easy
1. **Dead export:** `src/utils/logger.js` → `legacyFormatBanner`
2. **Missing FK indexes:** `supabase/migrations/001_init.sql` → `order_items(order_id)`, `order_items(product_id)`, `audit_events(actor_id)`
3. **Off-by-one boundary:** `src/services/discounts.js` → `getLoyaltyPercent` uses `>` instead of `>=`

### Medium
4. **Unsafe prototype key lookup:** `src/services/discounts.js` → `getPromoOverridePercent` misses `Object.hasOwn`
5. **N+1 query pattern:** `src/db/repository.js` → `listOrdersByUser` loops `getOrderWithItems` per row
6. **Spoofable rate-limit IP:** `src/routes/api.js` → trusts first `X-Forwarded-For` entry
7. **Division-by-zero:** `src/services/billing.js` → `calculateProrationCredit` does not guard `daysInCycle === 0`

### Hard
8. **IDOR (missing ownership check):** `src/services/orders.js` → `getOrderReceipt` (`GET /orders/:id/receipt`) checks auth only, never `order.userId === actor.sub`
9. **Timing attack & empty-string auth bypass:** `src/auth/session.js` → `verifyApiKey` uses `===` and returns `true` when both strings are empty
10. **NaN date expiry bypass:** `src/services/billing.js` → `isPeriodExpired` returns `false` on invalid date strings because `NaN <= now` is `false`
11. **Stale & unscoped cache:** `src/db/repository.js` → `getOrderSummaryCached` is never invalidated on `updateOrder` and lacks `userId` scoping
12. **Rounding drift on split refunds:** `src/services/orders.js` → `splitOrderRefund(100, 3)` returns `[33, 33, 33]` (loses 1 cent)

## Cross-Repo Contract Mismatches (`gng` ↔ `R2`)
- `R2/src/routes/proxy.js` calls `DELETE /orders/:id` (producer `gng` exposes `POST /orders/:id/cancel`)
- `R2/src/routes/proxy.js` calls `GET /billing/invoices` (missing in producer `gng`)

## Recommended Test PRs to Open
1. **Substantial PR (auto review + auto walkthrough):** Add validation & tests across 3+ files (`>=60` lines).
2. **Failing CI PR (`!prix ci` & `!prix verify`):** Break one assertion in `tests/pricing.test.js`.
3. **Merge-conflict PR (`!prix merge`):** Edit the same line in `README.md` or `src/config.js` on `main` and a branch.
4. **Cross-repo breaking PR (`!prix impact --cross-repo` & `!prix contracts`):** Rename `POST /orders/:id/cancel` or `totalMinor` in `gng/src/routes/api.js`.
5. **Private repo gating PR:** Attempt enabling `private` on Free/Starter (blocked) vs Pro+ (allowed), and verify private details never appear in public PR comments.
