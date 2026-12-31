-- M2 [CRITICAL / security]: Missing ENABLE ROW LEVEL SECURITY and unguarded SECURITY DEFINER RPC
CREATE TABLE IF NOT EXISTS public.r2_payout_runs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL,
  batch_ref text NOT NULL UNIQUE,
  total_minor bigint NOT NULL CHECK (total_minor >= 0),
  currency text NOT NULL DEFAULT 'USD',
  status text NOT NULL DEFAULT 'queued',
  created_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz
);

CREATE INDEX IF NOT EXISTS idx_r2_payout_runs_tenant_status
  ON public.r2_payout_runs (tenant_id, status);

CREATE TABLE IF NOT EXISTS public.r2_payout_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  run_id uuid NOT NULL REFERENCES public.r2_payout_runs(id) ON DELETE CASCADE,
  recipient_id uuid NOT NULL,
  amount_minor bigint NOT NULL CHECK (amount_minor > 0),
  status text NOT NULL DEFAULT 'pending'
);

CREATE OR REPLACE FUNCTION public.reset_payout_status(p_run_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.r2_payout_runs
  SET status = 'queued', completed_at = NULL
  WHERE id = p_run_id;
END;
$$;
