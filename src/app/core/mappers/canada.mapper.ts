import { CanadaRecord, RegionSnapshot } from '../models/canada.models';
import { parseNullableNumber } from '../utils/parse';

export function mapCanadaRecord(record: CanadaRecord): RegionSnapshot {
  return {
    pruid: record.pruid,
    prname: record.prname,
    prnameFR: record.prnameFR,
    date: record.date,
    reportingWeek: parseNullableNumber(record.reporting_week),
    reportingYear: parseNullableNumber(record.reporting_year),
    totalCases: parseNullableNumber(record.totalcases),
    casesLast7: parseNullableNumber(record.numtotal_last7),
    caseRateTotal: parseNullableNumber(record.ratecases_total),
    totalDeaths: parseNullableNumber(record.numdeaths),
    deathsLast7: parseNullableNumber(record.numdeaths_last7),
    deathRate: parseNullableNumber(record.ratedeaths),
    caseRateLast7: parseNullableNumber(record.ratecases_last7),
    deathRateLast7: parseNullableNumber(record.ratedeaths_last7),
    casesLast14: parseNullableNumber(record.numtotal_last14),
    deathsLast14: parseNullableNumber(record.numdeaths_last14),
    caseRateLast14: parseNullableNumber(record.ratetotal_last14),
    deathRateLast14: parseNullableNumber(record.ratedeaths_last14),
    avgCasesLast7: parseNullableNumber(record.avgcases_last7),
    avgIncidenceLast7: parseNullableNumber(record.avgincidence_last7),
    avgDeathsLast7: parseNullableNumber(record.avgdeaths_last7),
    avgDeathRateLast7: parseNullableNumber(record.avgratedeaths_last7),
  };
}

export function mapCanadaRecords(
  records: readonly CanadaRecord[]
): RegionSnapshot[] {
  return records.map(mapCanadaRecord);
}
