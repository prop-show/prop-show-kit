-- Pre-aggregated daily counts per country/region and traffic source.
CREATE TABLE IF NOT EXISTS download_country_daily (
  country TEXT NOT NULL,
  day TEXT NOT NULL,
  source TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (country, day, source)
);

CREATE INDEX IF NOT EXISTS idx_download_country_daily_source_day
  ON download_country_daily (source, day);

-- Backfill existing non-bot events into the country summary table.
INSERT INTO download_country_daily (country, day, source, count)
SELECT
  COALESCE(NULLIF(UPPER(TRIM(country)), ''), 'UNKNOWN') AS country,
  day,
  source,
  COUNT(*) AS count
FROM download_events
WHERE source IN ('cli', 'browser')
GROUP BY COALESCE(NULLIF(UPPER(TRIM(country)), ''), 'UNKNOWN'), day, source
ON CONFLICT(country, day, source) DO UPDATE SET count = excluded.count;
