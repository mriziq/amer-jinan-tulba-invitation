CREATE TABLE IF NOT EXISTS households (
  token_hash TEXT PRIMARY KEY,
  guests TEXT NOT NULL,
  plus_one INTEGER NOT NULL DEFAULT 0 CHECK (plus_one IN (0, 1)),
  response TEXT,
  updated_at TEXT
);
