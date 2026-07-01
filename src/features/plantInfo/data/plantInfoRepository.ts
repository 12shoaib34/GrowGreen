import figData from '../../../../assets/data/plants/fig.json';
import guavaData from '../../../../assets/data/plants/guava.json';
import lemonData from '../../../../assets/data/plants/lemon.json';
import strawberryData from '../../../../assets/data/plants/strawberry.json';

export type PlantInfoJson = {
  name?: string;
  scientificName?: string;
  summary?: string;
  light?: string;
  watering?: string;
  soil?: string;
  fertilizer?: string;
  temperature?: string;
  humidity?: string;
  season?: string;
  notes?: string | string[];
  commonProblems?: string[];
  tags?: string[];
};

export type PlantInfo = {
  id: string;
  name: string;
  scientificName?: string;
  summary?: string;
  careItems: Array<{
    label: string;
    value: string;
  }>;
  notes: string[];
  commonProblems: string[];
  tags: string[];
};

const plantDataRegistry: Array<{ id: string; data: PlantInfoJson }> = [
  { id: 'fig', data: figData },
  { id: 'guava', data: guavaData },
  { id: 'lemon', data: lemonData },
  { id: 'strawberry', data: strawberryData },
];

function titleFromId(id: string) {
  return id
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function normalizeNotes(notes: PlantInfoJson['notes']) {
  if (!notes) {
    return [];
  }

  return Array.isArray(notes) ? notes.filter(Boolean) : [notes].filter(Boolean);
}

function normalizePlantInfo(id: string, data: PlantInfoJson): PlantInfo | null {
  const hasContent = Object.values(data).some((value) =>
    Array.isArray(value) ? value.length > 0 : Boolean(value),
  );

  if (!hasContent) {
    return null;
  }

  const careItems = [
    ['Light', data.light],
    ['Watering', data.watering],
    ['Soil', data.soil],
    ['Fertilizer', data.fertilizer],
    ['Temperature', data.temperature],
    ['Humidity', data.humidity],
    ['Season', data.season],
  ]
    .filter((item): item is [string, string] => Boolean(item[1]))
    .map(([label, value]) => ({ label, value }));

  return {
    id,
    name: data.name?.trim() || titleFromId(id),
    scientificName: data.scientificName,
    summary: data.summary,
    careItems,
    notes: normalizeNotes(data.notes),
    commonProblems: data.commonProblems ?? [],
    tags: data.tags ?? [],
  };
}

export function listPlantInfo() {
  return plantDataRegistry
    .map((item) => normalizePlantInfo(item.id, item.data))
    .filter((item): item is PlantInfo => Boolean(item))
    .sort((first, second) => first.name.localeCompare(second.name));
}
