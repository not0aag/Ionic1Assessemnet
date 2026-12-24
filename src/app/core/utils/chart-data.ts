import { ChartDataset } from 'chart.js';
import { formatNumber } from './format';
import { ChartTableRow } from '../../shared/components/chart-card/chart-card.component';

export function downsample<T>(rows: readonly T[], maxPoints = 180): T[] {
  if (rows.length <= maxPoints) {
    return [...rows];
  }

  const step = Math.ceil(rows.length / maxPoints);
  return rows.filter((_, index) => index % step === 0 || index === rows.length - 1);
}

export function lineDataset(
  label: string,
  data: Array<number | null>,
  color: string,
  fill = false,
  yAxisID: 'y' | 'y1' = 'y'
): ChartDataset<'line'> {
  return {
    label,
    data,
    borderColor: color,
    backgroundColor: fill ? `${color}33` : color,
    fill,
    tension: 0.25,
    spanGaps: true,
    pointRadius: 0,
    borderWidth: 2,
    yAxisID,
  };
}

export function barDataset(
  label: string,
  data: Array<number | null>,
  color: string
): ChartDataset<'bar'> {
  return {
    label,
    data,
    backgroundColor: color,
    borderRadius: 6,
  };
}

export function tableRows(
  labels: readonly string[],
  series: ReadonlyArray<ReadonlyArray<number | null>>,
  digits: readonly number[] = []
): ChartTableRow[] {
  return labels.map((label, index) => ({
    label,
    values: series.map((column, columnIndex) => {
      const value = column[index] ?? null;
      return value === null ? '—' : formatNumber(value, digits[columnIndex] ?? 0);
    }),
  }));
}
