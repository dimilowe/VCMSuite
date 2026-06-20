-- Site 404 scanner job and result storage

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS site_scans (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  start_url TEXT NOT NULL,
  domain TEXT NOT NULL,
  max_pages INTEGER NOT NULL DEFAULT 500,
  max_depth INTEGER NOT NULL DEFAULT 6,
  concurrency INTEGER NOT NULL DEFAULT 8,
  include_external BOOLEAN NOT NULL DEFAULT FALSE,
  strip_query_params BOOLEAN NOT NULL DEFAULT TRUE,
  soft404_patterns TEXT[] NOT NULL DEFAULT '{}'::text[],
  status TEXT NOT NULL DEFAULT 'queued',
  pages_crawled INTEGER NOT NULL DEFAULT 0,
  links_checked INTEGER NOT NULL DEFAULT 0,
  summary_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  error_text TEXT,
  started_at TIMESTAMPTZ,
  finished_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_site_scans_user_created
  ON site_scans (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_site_scans_status_created
  ON site_scans (status, created_at DESC);

CREATE TABLE IF NOT EXISTS site_scan_pages (
  id BIGSERIAL PRIMARY KEY,
  scan_id TEXT NOT NULL REFERENCES site_scans(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  status_code INTEGER,
  error_type TEXT,
  is_soft_404 BOOLEAN NOT NULL DEFAULT FALSE,
  content_type TEXT,
  title TEXT,
  response_ms INTEGER,
  depth INTEGER NOT NULL DEFAULT 0,
  fetched_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS ux_site_scan_pages_scan_url
  ON site_scan_pages (scan_id, url);

CREATE INDEX IF NOT EXISTS idx_site_scan_pages_scan_depth
  ON site_scan_pages (scan_id, depth ASC);

CREATE TABLE IF NOT EXISTS site_scan_links (
  id BIGSERIAL PRIMARY KEY,
  scan_id TEXT NOT NULL REFERENCES site_scans(id) ON DELETE CASCADE,
  source_url TEXT NOT NULL,
  target_url TEXT NOT NULL,
  is_internal BOOLEAN NOT NULL DEFAULT TRUE,
  link_type TEXT NOT NULL DEFAULT 'link',
  anchor_text TEXT,
  target_status_code INTEGER,
  target_error_type TEXT,
  target_is_soft_404 BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_site_scan_links_scan_source
  ON site_scan_links (scan_id, source_url);

CREATE INDEX IF NOT EXISTS idx_site_scan_links_scan_target
  ON site_scan_links (scan_id, target_url);

CREATE INDEX IF NOT EXISTS idx_site_scan_links_broken
  ON site_scan_links (scan_id)
  WHERE target_status_code IN (404, 410)
     OR target_status_code >= 500
     OR target_error_type IS NOT NULL
     OR target_is_soft_404 = TRUE;
