import { getDatabase } from '../../../shared/storage/database';

export type Plant = {
  id: string;
  name: string;
  addedDate: string;
  imageUri: string | null;
  createdAt: string;
  updatedAt: string;
};

type PlantRow = {
  id: string;
  name: string;
  added_date: string;
  image_uri: string | null;
  created_at: string;
  updated_at: string;
};

type CreatePlantInput = {
  name: string;
  addedDate: string;
  imageUri?: string | null;
};

function mapPlant(row: PlantRow): Plant {
  return {
    id: row.id,
    name: row.name,
    addedDate: row.added_date,
    imageUri: row.image_uri,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function createId() {
  return `plant_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export async function createPlant(input: CreatePlantInput) {
  const database = await getDatabase();
  const now = new Date().toISOString();
  const plant: Plant = {
    id: createId(),
    name: input.name.trim(),
    addedDate: input.addedDate,
    imageUri: input.imageUri ?? null,
    createdAt: now,
    updatedAt: now,
  };

  await database.runAsync(
    `INSERT INTO plants (id, name, added_date, image_uri, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?);`,
    [plant.id, plant.name, plant.addedDate, plant.imageUri, plant.createdAt, plant.updatedAt],
  );

  return plant;
}

export async function listPlants() {
  const database = await getDatabase();
  const rows = await database.getAllAsync<PlantRow>(
    `SELECT id, name, added_date, image_uri, created_at, updated_at
     FROM plants
     ORDER BY datetime(created_at) DESC;`,
  );

  return rows.map(mapPlant);
}

export async function getPlantById(id: string) {
  const database = await getDatabase();
  const row = await database.getFirstAsync<PlantRow>(
    `SELECT id, name, added_date, image_uri, created_at, updated_at
     FROM plants
     WHERE id = ?
     LIMIT 1;`,
    [id],
  );

  return row ? mapPlant(row) : null;
}

export async function countPlants() {
  const database = await getDatabase();
  const row = await database.getFirstAsync<{ total: number }>('SELECT COUNT(*) AS total FROM plants;');

  return row?.total ?? 0;
}
