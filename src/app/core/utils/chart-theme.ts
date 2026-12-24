export function readCssVar(name: string, fallback: string): string {
  if (typeof document === 'undefined') {
    return fallback;
  }

  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  return value || fallback;
}

export function chartPalette(): {
  text: string;
  grid: string;
  primary: string;
  deaths: string;
  hospital: string;
  recovered: string;
  muted: string;
} {
  return {
    text: readCssVar('--ion-text-color', '#12202b'),
    grid: readCssVar('--app-chart-grid', 'rgba(18, 32, 43, 0.12)'),
    primary: readCssVar('--ion-color-primary', '#0f6e6b'),
    deaths: readCssVar('--ion-color-danger', '#c2413b'),
    hospital: readCssVar('--ion-color-warning', '#c47b12'),
    recovered: readCssVar('--ion-color-success', '#1f8a5b'),
    muted: readCssVar('--ion-color-medium', '#5d6b76'),
  };
}
