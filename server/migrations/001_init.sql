-- ClientDesk — initial schema
-- Sob date 'YYYY-MM-DD' string hishebe rakha hoy (frontend er sathe match korte).

CREATE TABLE IF NOT EXISTS users (
  id            TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL CHECK (role IN ('admin', 'manager', 'staff')),
  status        TEXT NOT NULL DEFAULT 'Active',
  created_at    TEXT
);

CREATE TABLE IF NOT EXISTS organizations (
  id         TEXT PRIMARY KEY,
  name       TEXT NOT NULL,
  industry   TEXT,
  city       TEXT,
  address    TEXT,
  website    TEXT,
  phone      TEXT,
  email      TEXT,
  created_at TEXT
);

CREATE TABLE IF NOT EXISTS clients (
  id          TEXT PRIMARY KEY,
  org_id      TEXT NOT NULL REFERENCES organizations (id),
  name        TEXT NOT NULL,
  email       TEXT,
  phone       TEXT,
  designation TEXT,
  status      TEXT NOT NULL DEFAULT 'Potential',
  owner_id    TEXT REFERENCES users (id),
  created_at  TEXT
);

CREATE TABLE IF NOT EXISTS interactions (
  id             TEXT PRIMARY KEY,
  client_id      TEXT NOT NULL REFERENCES clients (id) ON DELETE CASCADE,
  type           TEXT NOT NULL,
  summary        TEXT NOT NULL,
  date           TEXT,
  follow_up_date TEXT,
  follow_up_done INTEGER NOT NULL DEFAULT 0,
  user_id        TEXT REFERENCES users (id)
);

CREATE TABLE IF NOT EXISTS tasks (
  id          TEXT PRIMARY KEY,
  client_id   TEXT NOT NULL REFERENCES clients (id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  assignee_id TEXT REFERENCES users (id),
  due_date    TEXT,
  status      TEXT NOT NULL DEFAULT 'Pending',
  priority    TEXT NOT NULL DEFAULT 'Medium'
);

CREATE TABLE IF NOT EXISTS documents (
  id          TEXT PRIMARY KEY,
  client_id   TEXT NOT NULL REFERENCES clients (id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  size        INTEGER NOT NULL DEFAULT 0,
  uploaded_by TEXT REFERENCES users (id),
  uploaded_at TEXT
);
