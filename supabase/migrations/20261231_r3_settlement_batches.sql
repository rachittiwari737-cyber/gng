-- D5 [CRITICAL / security]: Missing ENABLE ROW LEVEL SECURITY on public.r3_settlement_batches
CREATE TABLE IF NOT EXISTS public.r3_settlement_batches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid NOT NULL,
  batch_code text NOT NULL UNIQUE,
  gross_minor bigint NOT NULL CHECK (gross_minor >= 0),
  currency text NOT NULL DEFAULT 'USD',
  status text NOT NULL DEFAULT 'queued',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- D6 [CRITICAL / security]: SECURITY DEFINER RPC with no auth check and no REVOKE EXECUTE
CREATE OR REPLACE FUNCTION public.requeue_settlement_batch(p_batch_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.r3_settlement_batches
  SET status = 'queued'
  WHERE id = p_batch_id;
END;
$$;
