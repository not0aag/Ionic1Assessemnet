import { mapCanadaRecord } from './canada.mapper';
import { CanadaRecord } from '../models/canada.models';

const base: CanadaRecord = {
  pruid: '1',
  prname: 'Canada',
  prnameFR: 'Canada',
  date: '2024-09-21',
  reporting_week: '38',
  reporting_year: '2024',
  update: '',
  totalcases: '-',
  numtotal_last7: '-',
  ratecases_total: '-',
  numdeaths: '60871',
  numdeaths_last7: '61.0',
  ratedeaths: '151.81',
  ratecases_last7: '-',
  ratedeaths_last7: '0.15',
  numtotal_last14: '-',
  numdeaths_last14: '113.0',
  ratetotal_last14: '-',
  ratedeaths_last14: '0.28',
  avgcases_last7: '-',
  avgincidence_last7: '-',
  avgdeaths_last7: '8.71',
  avgratedeaths_last7: '0.02',
};

describe('mapCanadaRecord', () => {
  it('converts numeric strings and treats dashes as null', () => {
    const mapped = mapCanadaRecord(base);
    expect(mapped.totalCases).toBeNull();
    expect(mapped.totalDeaths).toBe(60871);
    expect(mapped.avgDeathsLast7).toBe(8.71);
    expect(mapped.reportingWeek).toBe(38);
  });
});
