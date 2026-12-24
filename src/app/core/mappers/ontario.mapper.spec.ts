import { buildFieldIndex, mapOntarioPayload, mapOntarioRow } from './ontario.mapper';
import { OntarioCasesPayload } from '../models/ontario.models';

const payload: OntarioCasesPayload = {
  fields: [
    { id: '_id', type: 'int' },
    { id: 'Reported Date', type: 'timestamp' },
    { id: 'Confirmed Positive', type: 'numeric' },
    { id: 'Resolved', type: 'numeric' },
    { id: 'Deaths', type: 'numeric' },
    { id: 'Deaths_New_Methodology', type: 'numeric' },
    { id: 'Total Cases', type: 'numeric' },
    { id: 'Number of patients hospitalized with COVID-19', type: 'numeric' },
    { id: 'Number of patients in ICU due to COVID-19', type: 'numeric' },
    { id: 'Number of patients in ICU on a ventilator due to COVID-19', type: 'numeric' },
  ],
  records: [
    [1, '2023-04-04T00:00:00', 4770, 1587996, null, 16404, 1609170, 812, 80, 26],
  ],
};

describe('ontario mapper', () => {
  it('derives column positions from fields rather than hard-coded indexes', () => {
    const index = buildFieldIndex(payload.fields);
    expect(index['Total Cases']).toBe(6);
    expect(index['Deaths_New_Methodology']).toBe(5);
  });

  it('keeps unreported values as null and computes active cases', () => {
    const index = buildFieldIndex(payload.fields);
    const row = payload.records[0];
    expect(row).toBeDefined();
    const mapped = mapOntarioRow(row ?? [], index);
    expect(mapped?.deaths).toBeNull();
    expect(mapped?.deathsNewMethodology).toBe(16404);
    expect(mapped?.activeCases).toBe(1609170 - 1587996 - 16404);
    expect(mapped?.date).toBe('2023-04-04');
  });

  it('maps a full payload', () => {
    expect(mapOntarioPayload(payload).length).toBe(1);
  });
});
