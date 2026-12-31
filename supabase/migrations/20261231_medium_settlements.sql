-- Medium stress PR migration: intentionally missing RLS + SECURITY DEFINER hazard
CREATE TABLE IF NOT EXISTS public.settlement_batches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  merchant_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  batch_date date NOT NULL,
  currency text NOT NULL DEFAULT 'USD',
  gross_minor bigint NOT NULL CHECK (gross_minor >= 0),
  fee_minor bigint NOT NULL CHECK (fee_minor >= 0),
  net_minor bigint NOT NULL CHECK (net_minor >= 0),
  bank_reference text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reconciled', 'settled', 'failed')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_settlement_batches_merchant
  ON public.settlement_batches (merchant_id, batch_date DESC);

CREATE OR REPLACE FUNCTION public.mark_settlement_settled(p_batch_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE public.settlement_batches
  SET status = 'settled'
  WHERE id = p_batch_id
    AND merchant_id = auth.uid()
    AND status IN ('pending', 'reconciled');
END;
$$;

GRANT EXECUTE ON FUNCTION public.mark_settlement_settled(uuid) TO authenticated;
