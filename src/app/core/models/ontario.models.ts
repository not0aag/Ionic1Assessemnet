export interface CkanField {
  id: string;
  type: string;
}

export interface OntarioCasesPayload {
  fields: CkanField[];
  records: unknown[][];
}

export interface OntarioCaseSnapshot {
  id: number | null;
  date: string;
  confirmedPositive: number | null;
  resolved: number | null;
  deaths: number | null;
  deathsNewMethodology: number | null;
  totalCases: number | null;
  testsCompletedLastDay: number | null;
  percentPositiveLastDay: number | null;
  underInvestigation: number | null;
  hospitalized: number | null;
  icu: number | null;
  icuVentilator: number | null;
  ltcResidentCases: number | null;
  ltcResidentDeaths: number | null;
  alpha: number | null;
  beta: number | null;
  gamma: number | null;
  delta: number | null;
  newlyReportedDeaths: number | null;
  activeCases: number | null;
}

export type OntarioFieldIndex = Readonly<Record<string, number>>;
