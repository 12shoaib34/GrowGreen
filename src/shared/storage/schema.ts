export const schemaStatements = [
  `CREATE TABLE IF NOT EXISTS plants (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL,
    added_date TEXT NOT NULL,
    image_uri TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS tea_batches (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL,
    start_date_time TEXT NOT NULL,
    duration_hours INTEGER NOT NULL,
    ready_at TEXT NOT NULL,
    status TEXT NOT NULL,
    completed_at TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS checklist_tasks (
    id TEXT PRIMARY KEY NOT NULL,
    period_type TEXT NOT NULL,
    period_key TEXT NOT NULL,
    title TEXT NOT NULL,
    unlock_at TEXT,
    completed_at TEXT,
    reminder_type TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS reminder_schedules (
    id TEXT PRIMARY KEY NOT NULL,
    owner_type TEXT NOT NULL,
    owner_id TEXT NOT NULL,
    notification_id TEXT,
    scheduled_at TEXT NOT NULL,
    repeat_interval_hours INTEGER,
    status TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY NOT NULL,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );`,
];
