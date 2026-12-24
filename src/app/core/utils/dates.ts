import { ChartRange } from '../models/app.models';

const DAY_MS = 24 * 60 * 60 * 1000;

export function rangeToDays(range: ChartRange): number | null {
  switch (range) {
    case '30d':
      return 30;
    case '90d':
      return 90;
    case '1y':
      return 365;
    case 'all':
      return null;
  }
}

export function filterByRange<T extends { date: string }>(
  rows: readonly T[],
  range: ChartRange
): T[] {
  if (rows.length === 0 || range === 'all') {
    return [...rows];
  }

  const days = rangeToDays(range);
  const last = rows[rows.length - 1];
  if (days === null || !last) {
    return [...rows];
  }

  const end = Date.parse(`${last.date}T00:00:00Z`);
  if (!Number.isFinite(end)) {
    return [...rows];
  }

  const start = end - days * DAY_MS;
  return rows.filter((row) => {
    const time = Date.parse(`${row.date}T00:00:00Z`);
    return Number.isFinite(time) && time >= start;
  });
}

export function compareIsoDates(a: string, b: string): number {
  return a.localeCompare(b);
}

export function formatDisplayDate(isoDate: string | null | undefined): string {
  if (!isoDate) {
    return 'Not reported';
  }

  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }

  return new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function monthKey(isoDate: string): string {
  return isoDate.slice(0, 7);
}

export function matchesMonthQuery(isoDate: string, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return true;
  }

  if (isoDate.toLowerCase().includes(normalized)) {
    return true;
  }

  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return false;
  }

  const monthName = new Intl.DateTimeFormat('en-CA', { month: 'long' })
    .format(date)
    .toLowerCase();
  const shortMonth = new Intl.DateTimeFormat('en-CA', { month: 'short' })
    .format(date)
    .toLowerCase();
  const year = String(date.getFullYear());

  return (
    monthName.includes(normalized) ||
    shortMonth.includes(normalized) ||
    year.includes(normalized) ||
    `${monthName} ${year}`.includes(normalized)
  );
}
