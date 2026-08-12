-- Rolling 24-hour free tool usage ledger. Anonymous identities are one-way IP hashes.
CREATE TABLE IF NOT EXISTS daily_tool_usage (
  id BIGSERIAL PRIMARY KEY,
  identity_key TEXT NOT NULL,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  tool_slug TEXT NOT NULL,
  used_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_daily_tool_usage_identity_used
  ON daily_tool_usage (identity_key, used_at DESC);

CREATE INDEX IF NOT EXISTS idx_daily_tool_usage_cleanup
  ON daily_tool_usage (used_at);
