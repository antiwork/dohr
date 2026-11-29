-- Ported from the Postgres schema. Timestamps are UTC text in the same
-- "YYYY-MM-DD HH:MM:SS.SSS" form as SQLite's datetime(), so they compare
-- correctly against datetime('now', ...). Booleans are 0/1 integers.
-- AUTOINCREMENT keeps ids from being reused, like the Postgres sequences.

CREATE TABLE entrances (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  "timestamp" TEXT DEFAULT (strftime('%Y-%m-%d %H:%M:%f', 'now'))
);

CREATE TABLE systems (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  is_paused INTEGER NOT NULL,
  spotify_access_token TEXT,
  spotify_refresh_token TEXT,
  spotify_token_expiry INTEGER,
  spotify_device_id TEXT,
  name TEXT,
  slug TEXT,
  pin TEXT
);

CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  audio_uri TEXT NOT NULL,
  photo_url TEXT NOT NULL,
  track_name TEXT NOT NULL
);
