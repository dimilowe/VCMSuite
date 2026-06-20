-- Shared tool job state and saved identity anchor packs

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS tool_jobs (
  id UUID PRIMARY KEY,
  tool_slug TEXT NOT NULL,
  status TEXT NOT NULL,
  stage TEXT NOT NULL,
  progress INTEGER NOT NULL DEFAULT 0,
  error TEXT,
  input_key TEXT,
  output_key TEXT,
  meta_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tool_jobs_tool_slug
  ON tool_jobs (tool_slug);

CREATE INDEX IF NOT EXISTS idx_tool_jobs_status
  ON tool_jobs (status);

CREATE INDEX IF NOT EXISTS idx_tool_jobs_updated
  ON tool_jobs (updated_at DESC);

CREATE TABLE IF NOT EXISTS character_packs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  name TEXT,
  locked_identity_text TEXT NOT NULL,
  style_preset TEXT NOT NULL,
  scene_description TEXT,
  concept_image_key TEXT,
  anchor_front_key TEXT NOT NULL,
  anchor_profile_key TEXT NOT NULL,
  anchor_action_key TEXT NOT NULL,
  concept_attempts INTEGER NOT NULL DEFAULT 0,
  anchor_attempts INTEGER NOT NULL DEFAULT 0,
  max_concept_attempts INTEGER NOT NULL DEFAULT 5,
  max_anchor_attempts INTEGER NOT NULL DEFAULT 3,
  status TEXT NOT NULL DEFAULT 'saved',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_character_packs_owner_created
  ON character_packs (owner_user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_character_packs_status
  ON character_packs (status);
