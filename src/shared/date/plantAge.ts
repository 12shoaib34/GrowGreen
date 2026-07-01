import { intervalToDuration } from 'date-fns';

export function formatPlantAge(fromDate: Date, toDate = new Date()) {
  const duration = intervalToDuration({ start: fromDate, end: toDate });
  const parts = [
    duration.years ? `${duration.years} Year${duration.years === 1 ? '' : 's'}` : null,
    duration.months ? `${duration.months} Month${duration.months === 1 ? '' : 's'}` : null,
    duration.days ? `${duration.days} Day${duration.days === 1 ? '' : 's'}` : null,
  ].filter(Boolean);

  return parts.length > 0 ? `${parts.join(' ')} Old` : 'Added Today';
}
