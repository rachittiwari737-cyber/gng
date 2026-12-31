-- L5a [CRITICAL / security]: Destructive DROP TABLE without expand-and-contract
DROP TABLE IF EXISTS public.legacy_invoices;

-- L5b [CRITICAL / security]: New public table created without ENABLE ROW LEVEL SECURITY
CREATE TABLE IF NOT EXISTS public.r3_event_archive (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL,
  event_type text NOT NULL,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  archived_at timestamptz NOT NULL DEFAULT now()
);
