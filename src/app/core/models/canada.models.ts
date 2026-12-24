export interface CanadaRecord {
  pruid: string;
  prname: string;
  prnameFR: string;
  date: string;
  reporting_week: string;
  reporting_year: string;
  update: string;
  totalcases: string;
  numtotal_last7: string;
  ratecases_total: string;
  numdeaths: string;
  numdeaths_last7: string;
  ratedeaths: string;
  ratecases_last7: string;
  ratedeaths_last7: string;
  numtotal_last14: string;
  numdeaths_last14: string;
  ratetotal_last14: string;
  ratedeaths_last14: string;
  avgcases_last7: string;
  avgincidence_last7: string;
  avgdeaths_last7: string;
  avgratedeaths_last7: string;
}

export interface RegionSnapshot {
  pruid: string;
  prname: string;
  prnameFR: string;
  date: string;
  reportingWeek: number | null;
  reportingYear: number | null;
  totalCases: number | null;
  casesLast7: number | null;
  caseRateTotal: number | null;
  totalDeaths: number | null;
  deathsLast7: number | null;
  deathRate: number | null;
  caseRateLast7: number | null;
  deathRateLast7: number | null;
  casesLast14: number | null;
  deathsLast14: number | null;
  caseRateLast14: number | null;
  deathRateLast14: number | null;
  avgCasesLast7: number | null;
  avgIncidenceLast7: number | null;
  avgDeathsLast7: number | null;
  avgDeathRateLast7: number | null;
}

export const CANADA_PRUID = '1';
export const REPATRIATED_PRUID = '99';

export const PROVINCE_PRUIDS: readonly string[] = [
  '10',
  '11',
  '12',
  '13',
  '24',
  '35',
  '46',
  '47',
  '48',
  '59',
  '60',
  '61',
  '62',
];
