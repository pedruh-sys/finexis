
CREATE TABLE public.page_views (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_path text NOT NULL,
  page_title text,
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  device_type text,
  browser text,
  os text,
  country text,
  city text,
  visitor_id text,
  session_id text,
  event_type text NOT NULL DEFAULT 'pageview',
  event_label text,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.page_views ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role can insert page_views"
  ON public.page_views FOR INSERT
  TO service_role
  WITH CHECK (true);

CREATE POLICY "Admins and managers can view page_views"
  ON public.page_views FOR SELECT
  TO authenticated
  USING (has_any_role(auth.uid()));

CREATE INDEX idx_page_views_created_at ON public.page_views (created_at DESC);
CREATE INDEX idx_page_views_visitor_id ON public.page_views (visitor_id);
CREATE INDEX idx_page_views_page_path ON public.page_views (page_path);
CREATE INDEX idx_page_views_utm_source ON public.page_views (utm_source);
