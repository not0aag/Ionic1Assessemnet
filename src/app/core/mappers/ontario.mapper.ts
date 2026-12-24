import {
  CkanField,
  OntarioCaseSnapshot,
  OntarioCasesPayload,
  OntarioFieldIndex,
} from '../models/ontario.models';
import { computeActiveCases, resolveOntarioDeaths } from '../utils/metrics';
import { parseNullableNumber, toIsoDate } from '../utils/parse';

export function buildFieldIndex(fields: readonly CkanField[]): OntarioFieldIndex {
  const index: Record<string, number> = {};
  fields.forEach((field, position) => {
    index[field.id] = position;
  });
  return index;
}

function cell(
  row: readonly unknown[],
  index: OntarioFieldIndex,
  field: string
): unknown {
  const position = index[field];
  if (position === undefined) {
    return null;
  }
  return row[position] ?? null;
}

export function mapOntarioRow(
  row: readonly unknown[],
  index: OntarioFieldIndex
): OntarioCaseSnapshot | null {
  const date = toIsoDate(cell(row, index, 'Reported Date'));
  if (!date) {
    return null;
  }

  const deaths = parseNullableNumber(cell(row, index, 'Deaths'));
  const deathsNewMethodology = parseNullableNumber(
    cell(row, index, 'Deaths_New_Methodology')
  );
  const resolvedDeaths = resolveOntarioDeaths(deaths, deathsNewMethodology);
  const totalCases = parseNullableNumber(cell(row, index, 'Total Cases'));
  const resolved = parseNullableNumber(cell(row, index, 'Resolved'));

  return {
    id: parseNullableNumber(cell(row, index, '_id')),
    date,
    confirmedPositive: parseNullableNumber(cell(row, index, 'Confirmed Positive')),
    resolved,
    deaths,
    deathsNewMethodology,
    totalCases,
    testsCompletedLastDay: parseNullableNumber(
      cell(row, index, 'Total tests completed in the last day')
    ),
    percentPositiveLastDay: parseNullableNumber(
      cell(row, index, 'Percent positive tests in last day')
    ),
    underInvestigation: parseNullableNumber(
      cell(row, index, 'Under Investigation')
    ),
    hospitalized: parseNullableNumber(
      cell(row, index, 'Number of patients hospitalized with COVID-19')
    ),
    icu: parseNullableNumber(
      cell(row, index, 'Number of patients in ICU due to COVID-19')
    ),
    icuVentilator: parseNullableNumber(
      cell(row, index, 'Number of patients in ICU on a ventilator due to COVID-19')
    ),
    ltcResidentCases: parseNullableNumber(
      cell(row, index, 'Total Positive LTC Resident Cases')
    ),
    ltcResidentDeaths: parseNullableNumber(
      cell(row, index, 'Total LTC Resident Deaths')
    ),
    alpha: parseNullableNumber(cell(row, index, 'Total_Lineage_B.1.1.7_Alpha')),
    beta: parseNullableNumber(cell(row, index, 'Total_Lineage_B.1.351_Beta')),
    gamma: parseNullableNumber(cell(row, index, 'Total_Lineage_P.1_Gamma')),
    delta: parseNullableNumber(cell(row, index, 'Total_Lineage_B.1.617.2_Delta')),
    newlyReportedDeaths: parseNullableNumber(
      cell(row, index, 'newly_reported_deaths')
    ),
    activeCases: computeActiveCases(totalCases, resolved, resolvedDeaths),
  };
}

export function mapOntarioPayload(
  payload: OntarioCasesPayload
): OntarioCaseSnapshot[] {
  const index = buildFieldIndex(payload.fields ?? []);
  return (payload.records ?? [])
    .map((row) => mapOntarioRow(row, index))
    .filter((row): row is OntarioCaseSnapshot => row !== null)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function latestOntarioSnapshot(
  rows: readonly OntarioCaseSnapshot[]
): OntarioCaseSnapshot | null {
  return rows.length > 0 ? rows[rows.length - 1] ?? null : null;
}
