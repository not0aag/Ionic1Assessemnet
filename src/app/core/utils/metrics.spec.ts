import { computeActiveCases, resolveOntarioDeaths } from './metrics';

describe('metrics', () => {
  it('computes active cases and clamps at zero', () => {
    expect(computeActiveCases(100, 70, 10)).toBe(20);
    expect(computeActiveCases(10, 8, 5)).toBe(0);
    expect(computeActiveCases(10, null, 1)).toBeNull();
  });

  it('falls back to the new death methodology', () => {
    expect(resolveOntarioDeaths(null, 12)).toBe(12);
    expect(resolveOntarioDeaths(9, 12)).toBe(9);
  });
});
