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

ALTER TABLE public.r2_payout_runs ENABLE ROW LEVEL SECURITY;

CREATE POLICY r2_payout_runs_tenant_isolation ON public.r2_payout_runs
  USING (tenant_id = (auth.jwt() ->> 'tenant_id')::uuid)
  WITH CHECK (tenant_id = (auth.jwt() ->> 'tenant_id')::uuid);

REVOKE ALL ON public.r2_payout_runs FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.r2_payout_runs TO authenticated;

CREATE INDEX IF NOT EXISTS idx_r2_payout_runs_tenant_status
  ON public.r2_payout_runs (tenant_id, status);

CREATE TABLE IF NOT EXISTS public.r2_payout_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  run_id uuid NOT NULL REFERENCES public.r2_payout_runs(id) ON DELETE CASCADE,
  recipient_id uuid NOT NULL,
  amount_minor bigint NOT NULL CHECK (amount_minor > 0),
  status text NOT NULL DEFAULT 'pending'
);

ALTER TABLE public.r2_payout_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY r2_payout_items_tenant_isolation ON public.r2_payout_items
  USING (EXISTS (
    SELECT 1 FROM public.r2_payout_runs r
    WHERE r.id = r2_payout_items.run_id
      AND r.tenant_id = (auth.jwt() ->> 'tenant_id')::uuid
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.r2_payout_runs r
    WHERE r.id = r2_payout_items.run_id
      AND r.tenant_id = (auth.jwt() ->> 'tenant_id')::uuid
  ));

REVOKE ALL ON public.r2_payout_items FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.r2_payout_items TO authenticated;

CREATE OR REPLACE FUNCTION public.reset_payout_status(p_run_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.r2_payout_runs
    WHERE id = p_run_id
      AND tenant_id = (auth.jwt() ->> 'tenant_id')::uuid
  ) THEN
    RAISE EXCEPTION 'not authorized' USING ERRCODE = '42501';
  END IF;

  UPDATE public.r2_payout_runs
  SET status = 'queued', completed_at = NULL
  WHERE id = p_run_id;

  UPDATE public.r2_payout_items
  SET status = 'pending'
  WHERE run_id = p_run_id;
END;
$$;
