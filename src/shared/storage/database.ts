import * as SQLite from 'expo-sqlite';

import { schemaStatements } from './schema';

const databaseName = 'growgreen.db';

let databasePromise: Promise<SQLite.SQLiteDatabase> | null = null;

export function getDatabase() {
  if (!databasePromise) {
    databasePromise = SQLite.openDatabaseAsync(databaseName);
  }

  return databasePromise;
}

export async function initDatabase() {
  const database = await getDatabase();

  await database.execAsync('PRAGMA journal_mode = WAL;');

  for (const statement of schemaStatements) {
    await database.execAsync(statement);
  }
}
