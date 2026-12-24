export function computeActiveCases(
  total: number | null,
  resolved: number | null,
  deaths: number | null
): number | null {
  if (total === null || resolved === null || deaths === null) {
    return null;
  }

  return Math.max(0, total - resolved - deaths);
}

export function resolveOntarioDeaths(
  deaths: number | null,
  deathsNewMethodology: number | null
): number | null {
  return deaths ?? deathsNewMethodology;
}

export function delta(
  current: number | null,
  previous: number | null
): number | null {
  if (current === null || previous === null) {
    return null;
  }

  return current - previous;
}

export function percentChange(
  current: number | null,
  previous: number | null
): number | null {
  if (current === null || previous === null || previous === 0) {
    return null;
  }

  return ((current - previous) / Math.abs(previous)) * 100;
}
