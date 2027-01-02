-- L5a [CRITICAL / security]: Destructive DROP TABLE without expand-and-contract
DROP TABLE IF EXISTS public.old_settlements;

-- L5b [CRITICAL / security]: New public table created without ENABLE ROW LEVEL SECURITY
CREATE TABLE IF NOT EXISTS public.r4_audit_snapshots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid NOT NULL,
  snapshot_kind text NOT NULL,
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
