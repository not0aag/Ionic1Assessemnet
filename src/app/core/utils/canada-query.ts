import {
  CANADA_PRUID,
  PROVINCE_PRUIDS,
  RegionSnapshot,
} from '../models/canada.models';
import { ProvinceSort } from '../models/app.models';

export function isProvinceSnapshot(snapshot: RegionSnapshot): boolean {
  return PROVINCE_PRUIDS.includes(snapshot.pruid);
}

export function seriesForRegion(
  rows: readonly RegionSnapshot[],
  pruid: string
): RegionSnapshot[] {
  return rows
    .filter((row) => row.pruid === pruid)
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function latestSnapshot(
  series: readonly RegionSnapshot[]
): RegionSnapshot | null {
  return series.length > 0 ? series[series.length - 1] ?? null : null;
}

export function previousSnapshot(
  series: readonly RegionSnapshot[]
): RegionSnapshot | null {
  return series.length > 1 ? series[series.length - 2] ?? null : null;
}

export function lastReported<T>(
  series: readonly T[],
  selector: (row: T) => number | null
): { value: number | null; row: T | null } {
  for (let index = series.length - 1; index >= 0; index -= 1) {
    const row = series[index];
    if (!row) {
      continue;
    }
    const value = selector(row);
    if (value !== null) {
      return { value, row };
    }
  }

  return { value: null, row: null };
}

export function previousReported<T extends { date: string }>(
  series: readonly T[],
  selector: (row: T) => number | null
): { value: number | null; row: T | null } {
  const latest = lastReported(series, selector);
  if (!latest.row) {
    return { value: null, row: null };
  }

  const index = series.findIndex((row) => row.date === latest.row?.date);
  if (index <= 0) {
    return { value: null, row: null };
  }

  return lastReported(series.slice(0, index), selector);
}

export function withLastReportedMetrics(
  series: readonly RegionSnapshot[]
): RegionSnapshot | null {
  const latest = latestSnapshot(series);
  if (!latest) {
    return null;
  }

  return {
    ...latest,
    totalCases: latest.totalCases ?? lastReported(series, (row) => row.totalCases).value,
    casesLast7: latest.casesLast7 ?? lastReported(series, (row) => row.casesLast7).value,
    caseRateTotal:
      latest.caseRateTotal ?? lastReported(series, (row) => row.caseRateTotal).value,
    caseRateLast7:
      latest.caseRateLast7 ?? lastReported(series, (row) => row.caseRateLast7).value,
    avgCasesLast7:
      latest.avgCasesLast7 ?? lastReported(series, (row) => row.avgCasesLast7).value,
    avgIncidenceLast7:
      latest.avgIncidenceLast7 ??
      lastReported(series, (row) => row.avgIncidenceLast7).value,
  };
}

export function latestProvinceSnapshots(
  rows: readonly RegionSnapshot[]
): RegionSnapshot[] {
  return PROVINCE_PRUIDS.map((pruid) =>
    withLastReportedMetrics(seriesForRegion(rows, pruid))
  ).filter((row): row is RegionSnapshot => row !== null);
}

export function canadaSeries(
  rows: readonly RegionSnapshot[]
): RegionSnapshot[] {
  return seriesForRegion(rows, CANADA_PRUID);
}

export function sortProvinces(
  rows: readonly RegionSnapshot[],
  sort: ProvinceSort,
  favourites: readonly string[],
  query: string
): RegionSnapshot[] {
  const normalized = query.trim().toLowerCase();
  const favouriteSet = new Set(favourites);

  const filtered = rows.filter((row) => {
    if (!normalized) {
      return true;
    }

    return (
      row.prname.toLowerCase().includes(normalized) ||
      row.prnameFR.toLowerCase().includes(normalized)
    );
  });

  return filtered.slice().sort((a, b) => {
    const aFav = favouriteSet.has(a.pruid) ? 0 : 1;
    const bFav = favouriteSet.has(b.pruid) ? 0 : 1;
    if (aFav !== bFav) {
      return aFav - bFav;
    }

    if (sort === 'name') {
      return a.prname.localeCompare(b.prname);
    }

    if (sort === 'rate') {
      return (b.caseRateLast7 ?? -1) - (a.caseRateLast7 ?? -1);
    }

    return (b.totalCases ?? -1) - (a.totalCases ?? -1);
  });
}
