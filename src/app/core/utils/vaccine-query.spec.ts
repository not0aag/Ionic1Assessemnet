import { VaccineSnapshot } from '../models/vaccine.models';
import { filterVaccineRecords } from './vaccine-query';

const rows: VaccineSnapshot[] = [
  {
    date: '2024-01-15',
    dailyDoses: 1,
    dailyAtLeastOne: 1,
    dailyFullyVaccinated: 1,
    dailyThirdDoses: 1,
    totalDoses: 1,
    totalAtLeastOne: 1,
    totalPartiallyVaccinated: 1,
    totalFullyVaccinated: 1,
    totalThirdDoses: 1,
  },
  {
    date: '2024-03-02',
    dailyDoses: 2,
    dailyAtLeastOne: 2,
    dailyFullyVaccinated: 2,
    dailyThirdDoses: 2,
    totalDoses: 2,
    totalAtLeastOne: 2,
    totalPartiallyVaccinated: 2,
    totalFullyVaccinated: 2,
    totalThirdDoses: 2,
  },
];

describe('filterVaccineRecords', () => {
  it('filters by month query and date range', () => {
    expect(
      filterVaccineRecords(rows, {
        query: 'march',
        startDate: null,
        endDate: null,
      }).map((row) => row.date)
    ).toEqual(['2024-03-02']);

    expect(
      filterVaccineRecords(rows, {
        query: '',
        startDate: '2024-02-01',
        endDate: '2024-12-31',
      }).map((row) => row.date)
    ).toEqual(['2024-03-02']);
  });
});
