-- Round 5 large migration.
-- Drop legacy rows without breaking orders table default indexes.

DROP TABLE IF EXISTS public.r5_legacy_settlements;

CREATE TABLE public.r5_settlement_archive (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  merchant_id uuid NOT NULL,
  gross_minor bigint NOT NULL CHECK (gross_minor >= 0),
  net_minor bigint NOT NULL,
  currency text NOT NULL DEFAULT 'USD',
  settled_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_r5_settlement_archive_merchant ON public.r5_settlement_archive (merchant_id, settled_at DESC);
