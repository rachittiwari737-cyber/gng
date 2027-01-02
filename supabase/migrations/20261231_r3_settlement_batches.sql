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

ALTER TABLE public.r3_settlement_batches ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS r3_settlement_batches_org_isolation ON public.r3_settlement_batches;
CREATE POLICY r3_settlement_batches_org_isolation ON public.r3_settlement_batches
  FOR ALL
  USING (org_id = auth.uid())
  WITH CHECK (org_id = auth.uid());

REVOKE ALL ON public.r3_settlement_batches FROM anon, authenticated;

-- D6 [CRITICAL / security]: SECURITY DEFINER RPC with no auth check and no REVOKE EXECUTE
CREATE OR REPLACE FUNCTION public.requeue_settlement_batch(p_batch_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'not authenticated' USING ERRCODE = '28000';
  END IF;

  UPDATE public.r3_settlement_batches
  SET status = 'queued'
  WHERE id = p_batch_id
    AND org_id = auth.uid()
    AND status IN ('failed', 'processing');

  IF NOT FOUND THEN
    RAISE EXCEPTION 'batch not found or not requeueable' USING ERRCODE = 'P0002';
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.requeue_settlement_batch(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.requeue_settlement_batch(uuid) TO authenticated;
