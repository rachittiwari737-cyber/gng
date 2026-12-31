-- Large stress PR migration: destructive DROP TABLE + missing RLS
DROP TABLE public.audit_events;

CREATE TABLE IF NOT EXISTS public.ledger_snapshots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL,
  balance_minor bigint NOT NULL,
  currency text NOT NULL,
  captured_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_ledger_snapshots_account
  ON public.ledger_snapshots (account_id, captured_at DESC);
