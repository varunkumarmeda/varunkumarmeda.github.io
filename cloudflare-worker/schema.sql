CREATE TABLE IF NOT EXISTS chat_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  session_id TEXT,
  question TEXT NOT NULL,
  reply TEXT,
  model TEXT,
  status INTEGER NOT NULL,
  latency_ms INTEGER,
  ip_address TEXT,
  country TEXT,
  city TEXT,
  colo TEXT,
  device_type TEXT,
  os TEXT,
  browser TEXT,
  user_agent TEXT,
  origin TEXT
);

CREATE INDEX IF NOT EXISTS idx_chat_logs_created_at ON chat_logs (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_chat_logs_session_id ON chat_logs (session_id);
