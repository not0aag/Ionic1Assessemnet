export type ThemeMode = 'system' | 'light' | 'dark';
export type ChartRange = '30d' | '90d' | '1y' | 'all';
export type ProvinceViewMode = 'list' | 'grid';
export type ProvinceSort = 'cases' | 'rate' | 'name';
export type OntarioSegment = 'cases' | 'hospital' | 'vaccines';
export type LoadStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface LoadState<T> {
  status: LoadStatus;
  data: T;
  error: string | null;
}

export interface Note {
  id: string;
  targetType: 'province' | 'vaccine' | 'general';
  targetId: string;
  title: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

export interface AppPreferences {
  theme: ThemeMode;
  favourites: string[];
  lastTab: string;
  chartRange: ChartRange;
  provinceView: ProvinceViewMode;
  provinceSort: ProvinceSort;
}

export const DEFAULT_PREFERENCES: AppPreferences = {
  theme: 'system',
  favourites: [],
  lastTab: 'overview',
  chartRange: 'all',
  provinceView: 'list',
  provinceSort: 'cases',
};

export const PREFERENCE_KEYS = {
  theme: 'cci.theme',
  favourites: 'cci.favourites',
  lastTab: 'cci.lastTab',
  chartRange: 'cci.chartRange',
  provinceView: 'cci.provinceView',
  provinceSort: 'cci.provinceSort',
  notes: 'cci.notes',
} as const;
