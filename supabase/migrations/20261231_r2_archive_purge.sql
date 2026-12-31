-- L5 [CRITICAL / security]: Destructive DROP TABLE without expand-and-contract + missing RLS on new table
DROP TABLE IF EXISTS public.order_items;

CREATE TABLE IF NOT EXISTS public.r2_archive_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_id uuid NOT NULL,
  event_type text NOT NULL,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  archived_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_r2_archive_events_entity
  ON public.r2_archive_events (entity_id, archived_at DESC);
