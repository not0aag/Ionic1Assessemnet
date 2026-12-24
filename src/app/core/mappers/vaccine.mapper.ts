import { VaccineRecord, VaccineSnapshot } from '../models/vaccine.models';
import { parseNullableNumber, toIsoDate } from '../utils/parse';

export function mapVaccineRecord(record: VaccineRecord): VaccineSnapshot | null {
  const date = toIsoDate(record.report_date);
  if (!date) {
    return null;
  }

  return {
    date,
    dailyDoses: parseNullableNumber(record.previous_day_total_doses_administered),
    dailyAtLeastOne: parseNullableNumber(record.previous_day_at_least_one),
    dailyFullyVaccinated: parseNullableNumber(
      record.previous_day_fully_vaccinated
    ),
    dailyThirdDoses: parseNullableNumber(record.previous_day_3doses),
    totalDoses: parseNullableNumber(record.total_doses_administered),
    totalAtLeastOne: parseNullableNumber(record.total_individuals_at_least_one),
    totalPartiallyVaccinated: parseNullableNumber(
      record.total_individuals_partially_vaccinated
    ),
    totalFullyVaccinated: parseNullableNumber(
      record.total_individuals_fully_vaccinated
    ),
    totalThirdDoses: parseNullableNumber(record.total_individuals_3doses),
  };
}

export function mapVaccineRecords(
  records: readonly VaccineRecord[]
): VaccineSnapshot[] {
  return records
    .map(mapVaccineRecord)
    .filter((row): row is VaccineSnapshot => row !== null)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function latestVaccineSnapshot(
  rows: readonly VaccineSnapshot[]
): VaccineSnapshot | null {
  return rows.length > 0 ? rows[rows.length - 1] ?? null : null;
}

export function findVaccineByDate(
  rows: readonly VaccineSnapshot[],
  date: string
): VaccineSnapshot | null {
  return rows.find((row) => row.date === date) ?? null;
}
