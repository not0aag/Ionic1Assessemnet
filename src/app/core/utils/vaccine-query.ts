import { VaccineSnapshot } from '../models/vaccine.models';
import { matchesMonthQuery } from './dates';

export interface VaccineListFilters {
  query: string;
  startDate: string | null;
  endDate: string | null;
}

export function filterVaccineRecords(
  rows: readonly VaccineSnapshot[],
  filters: VaccineListFilters
): VaccineSnapshot[] {
  return rows
    .filter((row) => {
      if (filters.startDate && row.date < filters.startDate) {
        return false;
      }
      if (filters.endDate && row.date > filters.endDate) {
        return false;
      }
      return matchesMonthQuery(row.date, filters.query);
    })
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));
}
