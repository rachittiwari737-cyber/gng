-- Lookup table for invoice classification tags (clean RLS-enabled migration)
CREATE TABLE IF NOT EXISTS public.r2_invoice_tags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tag_key text NOT NULL UNIQUE CHECK (char_length(tag_key) BETWEEN 2 AND 40),
  label text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.r2_invoice_tags ENABLE ROW LEVEL SECURITY;

CREATE POLICY r2_invoice_tags_authenticated_read
  ON public.r2_invoice_tags
  FOR SELECT
  TO authenticated
  USING (true);
