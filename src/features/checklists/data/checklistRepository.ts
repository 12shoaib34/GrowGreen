import { addDays, addMinutes, addMonths, format, startOfMonth, startOfWeek } from 'date-fns';

import { scheduleLocalNotification } from '../../../shared/notifications/notificationService';
import { getDatabase } from '../../../shared/storage/database';
import { getSetting } from '../../../shared/storage/settingsStore';

export type ChecklistPeriodType = 'monthly' | 'weekly';
export type ChecklistReminderType =
  | 'vermicompost_tea'
  | 'compost_top_dressing'
  | 'seaweed_spray'
  | 'neem_oil_spray';

export type ChecklistTask = {
  id: string;
  periodType: ChecklistPeriodType;
  periodKey: string;
  title: string;
  unlockAt: string | null;
  completedAt: string | null;
  reminderType: ChecklistReminderType;
  createdAt: string;
  updatedAt: string;
};

type ChecklistTaskRow = {
  id: string;
  period_type: ChecklistPeriodType;
  period_key: string;
  title: string;
  unlock_at: string | null;
  completed_at: string | null;
  reminder_type: ChecklistReminderType;
  created_at: string;
  updated_at: string;
};

type TaskSeed = {
  title: string;
  reminderType: ChecklistReminderType;
  unlockAt: Date | null;
};

function createId(prefix = 'task') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function mapChecklistTask(row: ChecklistTaskRow): ChecklistTask {
  return {
    id: row.id,
    periodType: row.period_type,
    periodKey: row.period_key,
    title: row.title,
    unlockAt: row.unlock_at,
    completedAt: row.completed_at,
    reminderType: row.reminder_type,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function monthKey(date: Date) {
  return format(date, 'yyyy-MM');
}

function weekKey(date: Date) {
  return format(startOfWeek(date, { weekStartsOn: 1 }), 'yyyy-MM-dd');
}

function parseReminderTime(value: string | null) {
  const [hours, minutes] = (value ?? '08:00').split(':').map(Number);

  return {
    hours: Number.isFinite(hours) ? hours : 8,
    minutes: Number.isFinite(minutes) ? minutes : 0,
  };
}

async function getMonthReminderDaysBefore() {
  const value = await getSetting('monthStartReminderDaysBefore');
  const parsed = Number(value);

  return [1, 2, 3, 5, 7].includes(parsed) ? parsed : 2;
}

async function addTask(periodType: ChecklistPeriodType, periodKeyValue: string, seed: TaskSeed) {
  const database = await getDatabase();
  const now = new Date().toISOString();

  await database.runAsync(
    `INSERT INTO checklist_tasks (
      id,
      period_type,
      period_key,
      title,
      unlock_at,
      completed_at,
      reminder_type,
      created_at,
      updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
    [
      createId(),
      periodType,
      periodKeyValue,
      seed.title,
      seed.unlockAt?.toISOString() ?? null,
      null,
      seed.reminderType,
      now,
      now,
    ],
  );
}

async function ensureMonthlyTasks(date: Date) {
  const database = await getDatabase();
  const currentMonthStart = startOfMonth(date);
  const currentMonthKey = monthKey(currentMonthStart);
  const existing = await database.getFirstAsync<{ total: number }>(
    `SELECT COUNT(*) AS total
     FROM checklist_tasks
     WHERE period_type = ? AND period_key = ?;`,
    ['monthly', currentMonthKey],
  );

  if ((existing?.total ?? 0) > 0) {
    return;
  }

  const monthlySeeds: TaskSeed[] = [
    {
      title: 'Vermicompost Tea',
      reminderType: 'vermicompost_tea',
      unlockAt: currentMonthStart,
    },
    {
      title: 'Compost Top Dressing',
      reminderType: 'compost_top_dressing',
      unlockAt: currentMonthStart,
    },
    {
      title: 'Seaweed Spray',
      reminderType: 'seaweed_spray',
      unlockAt: addDays(currentMonthStart, 3),
    },
  ];

  for (const seed of monthlySeeds) {
    await addTask('monthly', currentMonthKey, seed);
  }
}

async function ensureWeeklyTasks(date: Date) {
  const database = await getDatabase();
  const currentWeekKey = weekKey(date);
  const existing = await database.getFirstAsync<{ total: number }>(
    `SELECT COUNT(*) AS total
     FROM checklist_tasks
     WHERE period_type = ? AND period_key = ?;`,
    ['weekly', currentWeekKey],
  );

  if ((existing?.total ?? 0) > 0) {
    return;
  }

  await addTask('weekly', currentWeekKey, {
    title: 'Neem Oil Spray',
    reminderType: 'neem_oil_spray',
    unlockAt: startOfWeek(date, { weekStartsOn: 1 }),
  });
}

async function addReminderSchedule(
  ownerType: string,
  ownerId: string,
  scheduledAt: Date,
  notificationId: string | null,
  repeatIntervalHours: number | null = null,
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
      createId('reminder'),
      ownerType,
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

async function scheduleMonthStartReminder(date: Date) {
  const database = await getDatabase();
  const daysBefore = await getMonthReminderDaysBefore();
  const time = parseReminderTime(await getSetting('monthStartReminderTime'));
  let targetMonthStart = startOfMonth(addMonths(date, 1));
  let scheduledAt = addDays(targetMonthStart, -daysBefore);
  scheduledAt.setHours(time.hours, time.minutes, 0, 0);

  if (scheduledAt <= date) {
    targetMonthStart = startOfMonth(addMonths(date, 2));
    scheduledAt = addDays(targetMonthStart, -daysBefore);
    scheduledAt.setHours(time.hours, time.minutes, 0, 0);
  }

  const ownerId = monthKey(targetMonthStart);
  const existing = await database.getFirstAsync<{ id: string }>(
    `SELECT id
     FROM reminder_schedules
     WHERE owner_type = ? AND owner_id = ? AND status = ?
     LIMIT 1;`,
    ['month_start', ownerId, 'scheduled'],
  );

  if (existing) {
    return;
  }

  const notificationId = await scheduleLocalNotification(
    'GrowGreen',
    'New month is about to start. Prepare your Compost Tea.',
    scheduledAt,
  );
  await addReminderSchedule('month_start', ownerId, scheduledAt, notificationId);
}

async function scheduleWeeklyNeemReminder(date: Date) {
  const database = await getDatabase();
  const currentWeekKey = weekKey(date);
  const task = await database.getFirstAsync<ChecklistTaskRow>(
    `SELECT id, period_type, period_key, title, unlock_at, completed_at, reminder_type, created_at, updated_at
     FROM checklist_tasks
     WHERE period_type = ? AND period_key = ? AND reminder_type = ?
     LIMIT 1;`,
    ['weekly', currentWeekKey, 'neem_oil_spray'],
  );

  if (!task || task.completed_at) {
    return;
  }

  const existing = await database.getFirstAsync<{ id: string }>(
    `SELECT id
     FROM reminder_schedules
     WHERE owner_type = ? AND owner_id = ? AND status = ?
     LIMIT 1;`,
    ['checklist', task.id, 'scheduled'],
  );

  if (existing) {
    return;
  }

  const scheduledAt = addMinutes(date, 5);
  const notificationId = await scheduleLocalNotification(
    'Neem Oil Spray',
    'This week Neem Oil Spray is pending.',
    scheduledAt,
  );
  await addReminderSchedule('checklist', task.id, scheduledAt, notificationId, 168);
}

export async function ensureChecklistSchedule(date = new Date()) {
  await ensureMonthlyTasks(date);
  await ensureWeeklyTasks(date);
  await scheduleMonthStartReminder(date);
  await scheduleWeeklyNeemReminder(date);
}

export async function listCurrentChecklistTasks(date = new Date()) {
  await ensureChecklistSchedule(date);

  const database = await getDatabase();
  const rows = await database.getAllAsync<ChecklistTaskRow>(
    `SELECT id, period_type, period_key, title, unlock_at, completed_at, reminder_type, created_at, updated_at
     FROM checklist_tasks
     WHERE (period_type = ? AND period_key = ?)
        OR (period_type = ? AND period_key = ?)
     ORDER BY
       CASE period_type WHEN 'monthly' THEN 0 ELSE 1 END,
       datetime(unlock_at) ASC,
       datetime(created_at) ASC;`,
    ['monthly', monthKey(date), 'weekly', weekKey(date)],
  );

  return rows.map(mapChecklistTask);
}

export async function listPendingChecklistTasks(limit = 3) {
  const tasks = await listCurrentChecklistTasks();
  const now = new Date();

  return tasks
    .filter((task) => !task.completedAt)
    .sort((first, second) => {
      const firstLocked = first.unlockAt ? new Date(first.unlockAt) > now : false;
      const secondLocked = second.unlockAt ? new Date(second.unlockAt) > now : false;

      if (firstLocked !== secondLocked) {
        return firstLocked ? 1 : -1;
      }

      return new Date(first.unlockAt ?? first.createdAt).getTime() - new Date(second.unlockAt ?? second.createdAt).getTime();
    })
    .slice(0, limit);
}

export async function completeChecklistTask(id: string) {
  const database = await getDatabase();
  const task = await database.getFirstAsync<ChecklistTaskRow>(
    `SELECT id, period_type, period_key, title, unlock_at, completed_at, reminder_type, created_at, updated_at
     FROM checklist_tasks
     WHERE id = ?
     LIMIT 1;`,
    [id],
  );

  if (!task) {
    throw new Error('Checklist task not found.');
  }

  if (task.unlock_at && new Date(task.unlock_at) > new Date()) {
    throw new Error('This checklist task is locked until its unlock date.');
  }

  const now = new Date().toISOString();
  await database.runAsync(
    `UPDATE checklist_tasks
     SET completed_at = ?, updated_at = ?
     WHERE id = ?;`,
    [now, now, id],
  );

  await database.runAsync(
    `UPDATE reminder_schedules
     SET status = ?, updated_at = ?
     WHERE owner_type = ? AND owner_id = ?;`,
    ['cancelled', now, 'checklist', id],
  );
}
