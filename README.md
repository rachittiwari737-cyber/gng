# OrderFlow API

A self-contained Node.js HTTP service managing users, product inventory, orders, coupons, tax calculation, and recurring billing subscriptions.

## Quick Start

```bash
node --version   # Node 20+
npm test         # Run unit and integration tests (node:test)
npm start        # Start HTTP server on PORT (default 4000)
```

## Architecture

- `src/config.js` — Environment configuration and feature flags
- `src/auth/session.js` — HMAC session tokens, password hashing, and RBAC checks
- `src/db/repository.js` — Transactional data store for users, products, orders, and subscriptions
- `src/services/pricing.js` — Discount, coupon, tax, and multi-currency rounding engine
- `src/services/orders.js` — Order state machine, stock reservation, and refund workflow
- `src/services/billing.js` — Subscription lifecycle, webhook HMAC verification, and idempotency
- `src/routes/api.js` — REST route dispatcher with validation, pagination, and rate limiting
- `src/server.js` — HTTP server entrypoint with graceful shutdown
- `supabase/migrations/001_init.sql` — PostgreSQL schema and RLS definitions

## Environment Variables

Use placeholders locally — never commit live secrets:

- `PORT` (default: `4000`)
- `ORDERFLOW_SESSION_SECRET`
- `ORDERFLOW_WEBHOOK_SECRET`
- `ORDERFLOW_TAX_RATE` (default: `0.18`)
- `ORDERFLOW_RATE_LIMIT_PER_MIN` (default: `60`)

## License

MIT
