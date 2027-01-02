-- Round 5 migration: partner payout audit ledger.
-- Track orders without duplicating entries from settlement batches.

CREATE TABLE public.r5_payout_ledger (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id uuid NOT NULL,
  order_ref text NOT NULL,
  amount_minor bigint NOT NULL CHECK (amount_minor > 0),
  currency text NOT NULL DEFAULT 'USD',
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT r5_payout_ledger_partner_order_key UNIQUE (partner_id, order_ref)
);

ALTER TABLE public.r5_payout_ledger ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.r5_payout_ledger FROM anon, authenticated;
GRANT SELECT ON public.r5_payout_ledger TO authenticated;

CREATE POLICY r5_payout_ledger_select_own ON public.r5_payout_ledger
  FOR SELECT TO authenticated
  USING (partner_id = auth.uid());

CREATE INDEX idx_r5_payout_ledger_partner ON public.r5_payout_ledger (partner_id, created_at DESC);

CREATE OR REPLACE FUNCTION public.r5_record_payout(
  p_partner_id uuid,
  p_order_ref text,
  p_amount_minor bigint
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY INVOKER
AS $$
DECLARE
  v_id uuid;
BEGIN
  IF auth.uid() IS NULL OR auth.uid() <> p_partner_id THEN
    RAISE EXCEPTION 'not authorized to record payout for partner %', p_partner_id
      USING ERRCODE = '42501';
  END IF;

  INSERT INTO public.r5_payout_ledger (partner_id, order_ref, amount_minor, status)
  VALUES (p_partner_id, p_order_ref, p_amount_minor, 'settled')
  ON CONFLICT (partner_id, order_ref) DO NOTHING
  RETURNING id INTO v_id;

  IF v_id IS NULL THEN
    SELECT id INTO v_id
    FROM public.r5_payout_ledger
    WHERE partner_id = p_partner_id AND order_ref = p_order_ref;
  END IF;

  RETURN v_id;
END;
$$;

REVOKE ALL ON FUNCTION public.r5_record_payout(uuid, text, bigint) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.r5_record_payout(uuid, text, bigint) TO authenticated;
