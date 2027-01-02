-- F5 [CRITICAL / security]: Missing ENABLE ROW LEVEL SECURITY on public.r4_chargeback_cases
CREATE TABLE IF NOT EXISTS public.r4_chargeback_cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL,
  case_ref text NOT NULL UNIQUE,
  disputed_minor bigint NOT NULL CHECK (disputed_minor >= 0),
  currency text NOT NULL DEFAULT 'USD',
  status text NOT NULL DEFAULT 'open',
  opened_at timestamptz NOT NULL DEFAULT now()
);

-- F6 [CRITICAL / security]: SECURITY DEFINER RPC with no auth check and no REVOKE EXECUTE
CREATE OR REPLACE FUNCTION public.reopen_chargeback_case(p_case_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.r4_chargeback_cases
  SET status = 'open'
  WHERE id = p_case_id;
END;
$$;
