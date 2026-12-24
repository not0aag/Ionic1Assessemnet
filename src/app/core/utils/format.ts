export function formatNumber(
  value: number | null | undefined,
  digits = 0
): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return '—';
  }

  return new Intl.NumberFormat('en-CA', {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(value);
}

export function formatCompact(value: number | null | undefined): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return '—';
  }

  return new Intl.NumberFormat('en-CA', {
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatRate(
  value: number | null | undefined,
  digits = 2
): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return '—';
  }

  return `${formatNumber(value, digits)}`;
}

export function formatDelta(value: number | null | undefined): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return 'No prior period';
  }

  if (value === 0) {
    return 'No change';
  }

  const sign = value > 0 ? '+' : '';
  return `${sign}${formatNumber(value, Number.isInteger(value) ? 0 : 1)}`;
}
