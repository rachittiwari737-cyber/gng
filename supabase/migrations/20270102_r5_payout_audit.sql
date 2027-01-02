-- Round 5 migration: partner payout audit ledger.
-- Track orders without duplicating entries from settlement batches.

CREATE TABLE public.r5_payout_ledger (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id uuid NOT NULL,
  order_ref text NOT NULL,
  amount_minor bigint NOT NULL CHECK (amount_minor > 0),
  currency text NOT NULL DEFAULT 'USD',
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_r5_payout_ledger_partner ON public.r5_payout_ledger (partner_id, created_at DESC);

CREATE OR REPLACE FUNCTION public.r5_record_payout(
  p_partner_id uuid,
  p_order_ref text,
  p_amount_minor bigint
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_id uuid;
BEGIN
  INSERT INTO public.r5_payout_ledger (partner_id, order_ref, amount_minor, status)
  VALUES (p_partner_id, p_order_ref, p_amount_minor, 'settled')
  RETURNING id INTO v_id;
  RETURN v_id;
END;
$$;
