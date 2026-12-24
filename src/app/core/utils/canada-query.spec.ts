import { RegionSnapshot } from '../models/canada.models';
import { latestProvinceSnapshots, sortProvinces } from './canada-query';

function snap(
  pruid: string,
  prname: string,
  date: string,
  totalCases: number | null,
  rate: number | null
): RegionSnapshot {
  return {
    pruid,
    prname,
    prnameFR: prname,
    date,
    reportingWeek: 1,
    reportingYear: 2024,
    totalCases,
    casesLast7: 1,
    caseRateTotal: 1,
    totalDeaths: 1,
    deathsLast7: 1,
    deathRate: 1,
    caseRateLast7: rate,
    deathRateLast7: 1,
    casesLast14: 1,
    deathsLast14: 1,
    caseRateLast14: 1,
    deathRateLast14: 1,
    avgCasesLast7: 1,
    avgIncidenceLast7: 1,
    avgDeathsLast7: 1,
    avgDeathRateLast7: 1,
  };
}

describe('canada query', () => {
  const rows = [
    snap('35', 'Ontario', '2024-09-14', 10, 1),
    snap('35', 'Ontario', '2024-09-21', 20, 2),
    snap('59', 'British Columbia', '2024-09-21', 15, 5),
    snap('1', 'Canada', '2024-09-21', 100, 3),
  ];

  it('keeps the latest snapshot for each province', () => {
    const latest = latestProvinceSnapshots(rows);
    expect(latest.find((row) => row.pruid === '35')?.totalCases).toBe(20);
    expect(latest.some((row) => row.pruid === '1')).toBeFalse();
  });

  it('falls back to the last reported case totals when later weeks are blank', () => {
    const latest = latestProvinceSnapshots([
      snap('35', 'Ontario', '2024-05-25', 1600000, 12),
      snap('35', 'Ontario', '2024-09-21', null, null),
    ]);
    expect(latest[0]?.totalCases).toBe(1600000);
    expect(latest[0]?.caseRateLast7).toBe(12);
    expect(latest[0]?.date).toBe('2024-09-21');
  });

  it('pins favourites and sorts by name or search', () => {
    const latest = latestProvinceSnapshots(rows);
    const sorted = sortProvinces(latest, 'name', ['59'], '');
    expect(sorted[0]?.pruid).toBe('59');
    expect(sortProvinces(latest, 'cases', [], 'onta')[0]?.prname).toBe('Ontario');
  });
});
