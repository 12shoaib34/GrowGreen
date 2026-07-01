import { addHours, subMinutes } from 'date-fns';

import { scheduleLocalNotification } from '../../../shared/notifications/notificationService';
import { getSetting } from '../../../shared/storage/settingsStore';
import { getDatabase } from '../../../shared/storage/database';

export type TeaBatchStatus = 'active' | 'completed';

export type TeaBatch = {
  id: string;
  name: string;
  startDateTime: string;
  durationHours: number;
  readyAt: string;
  status: TeaBatchStatus;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

type TeaBatchRow = {
  id: string;
  name: string;
  start_date_time: string;
  duration_hours: number;
  ready_at: string;
  status: TeaBatchStatus;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
};

type CreateTeaInput = {
  name: string;
  startDateTime: string;
  durationHours: number;
};

function createId() {
  return `tea_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function mapTeaBatch(row: TeaBatchRow): TeaBatch {
  return {
    id: row.id,
    name: row.name,
    startDateTime: row.start_date_time,
    durationHours: row.duration_hours,
    readyAt: row.ready_at,
    status: row.status,
    completedAt: row.completed_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

async function getTeaRepeatIntervalHours() {
  const value = await getSetting('teaRepeatIntervalHours');
  const parsed = Number(value);

  return [1, 2, 3, 6].includes(parsed) ? parsed : 1;
}

async function addReminderSchedule(
  ownerId: string,
  scheduledAt: Date,
  notificationId: string | null,
  repeatIntervalHours: number | null,
) {
  const database = await getDatabase();
  const now = new Date().toISOString();

  await database.runAsync(
    `INSERT INTO reminder_schedules (
      id,
      owner_type,
      owner_id,
      notification_id,
      scheduled_at,
      repeat_interval_hours,
      status,
      created_at,
      updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
    [
      createId(),
      'tea',
      ownerId,
      notificationId,
      scheduledAt.toISOString(),
      repeatIntervalHours,
      'scheduled',
      now,
      now,
    ],
  );
}

async function scheduleTeaNotifications(tea: TeaBatch) {
  const readyAt = new Date(tea.readyAt);
  const warningAt = subMinutes(readyAt, 30);
  const repeatIntervalHours = await getTeaRepeatIntervalHours();
  const now = new Date();

  if (warningAt > now) {
    const notificationId = await scheduleLocalNotification(
      tea.name,
      `Your ${tea.name} will be ready in 30 minutes.`,
      warningAt,
    );
    await addReminderSchedule(tea.id, warningAt, notificationId, null);
  }

  const overdueAt = readyAt > now ? readyAt : addHours(now, repeatIntervalHours);
  const notificationId = await scheduleLocalNotification(
    tea.name,
    `${tea.name} is ready. Mark it complete when done.`,
    overdueAt,
  );
  await addReminderSchedule(tea.id, overdueAt, notificationId, repeatIntervalHours);
}

export async function createTeaBatch(input: CreateTeaInput) {
  const database = await getDatabase();
  const now = new Date().toISOString();
  const readyAt = addHours(new Date(input.startDateTime), input.durationHours).toISOString();
  const tea: TeaBatch = {
    id: createId(),
    name: input.name.trim(),
    startDateTime: input.startDateTime,
    durationHours: input.durationHours,
    readyAt,
    status: 'active',
    completedAt: null,
    createdAt: now,
    updatedAt: now,
  };

  await database.runAsync(
    `INSERT INTO tea_batches (
      id,
      name,
      start_date_time,
      duration_hours,
      ready_at,
      status,
      completed_at,
      created_at,
      updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
    [
      tea.id,
      tea.name,
      tea.startDateTime,
      tea.durationHours,
      tea.readyAt,
      tea.status,
      tea.completedAt,
      tea.createdAt,
      tea.updatedAt,
    ],
  );

  await scheduleTeaNotifications(tea);
  return tea;
}

export async function listTeaBatches() {
  const database = await getDatabase();
  const rows = await database.getAllAsync<TeaBatchRow>(
    `SELECT id, name, start_date_time, duration_hours, ready_at, status, completed_at, created_at, updated_at
     FROM tea_batches
     ORDER BY status ASC, datetime(created_at) DESC;`,
  );

  return rows.map(mapTeaBatch);
}

export async function completeTeaBatch(id: string) {
  const database = await getDatabase();
  const now = new Date().toISOString();

  await database.runAsync(
    `UPDATE tea_batches
     SET status = ?, completed_at = ?, updated_at = ?
     WHERE id = ?;`,
    ['completed', now, now, id],
  );

  await database.runAsync(
    `UPDATE reminder_schedules
     SET status = ?, updated_at = ?
     WHERE owner_type = ? AND owner_id = ?;`,
    ['cancelled', now, 'tea', id],
  );
}
