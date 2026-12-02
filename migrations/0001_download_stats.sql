-- Raw download events for flexible re-aggregation, auditing, and future backfills.
CREATE TABLE IF NOT EXISTS download_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL,
  day TEXT NOT NULL,
  country TEXT,
  user_agent TEXT,
  referer TEXT,
  source TEXT NOT NULL,
  status INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_download_events_day
  ON download_events (day);

CREATE INDEX IF NOT EXISTS idx_download_events_name_day
  ON download_events (name, day);

-- Pre-aggregated daily counts per registry entry and traffic source.
CREATE TABLE IF NOT EXISTS download_daily (
  name TEXT NOT NULL,
  day TEXT NOT NULL,
  source TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (name, day, source)
);

CREATE INDEX IF NOT EXISTS idx_download_daily_source_day
  ON download_daily (source, day);
