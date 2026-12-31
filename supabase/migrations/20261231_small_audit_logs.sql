-- Small stress PR clean migration (RLS enabled properly)
CREATE TABLE IF NOT EXISTS public.audit_search_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  query_digest text NOT NULL,
  result_count integer NOT NULL DEFAULT 0 CHECK (result_count >= 0),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_audit_search_logs_user_created
  ON public.audit_search_logs (user_id, created_at DESC);

ALTER TABLE public.audit_search_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY audit_search_logs_owner_read
  ON public.audit_search_logs
  FOR SELECT
  USING (auth.uid() = user_id);
