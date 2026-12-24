import { filterByRange, matchesMonthQuery } from './dates';

describe('dates', () => {
  const rows = [
    { date: '2024-01-01' },
    { date: '2024-03-01' },
    { date: '2024-03-20' },
    { date: '2024-04-01' },
  ];

  it('filters a trailing 30-day window from the last row', () => {
    expect(filterByRange(rows, '30d').map((row) => row.date)).toEqual([
      '2024-03-20',
      '2024-04-01',
    ]);
  });

  it('matches month names and years', () => {
    expect(matchesMonthQuery('2024-03-20', 'march')).toBeTrue();
    expect(matchesMonthQuery('2024-03-20', '2023')).toBeFalse();
  });
});
