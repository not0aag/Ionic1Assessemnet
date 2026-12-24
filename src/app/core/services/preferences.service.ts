import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { BehaviorSubject, Observable } from 'rxjs';
import {
  AppPreferences,
  ChartRange,
  DEFAULT_PREFERENCES,
  PREFERENCE_KEYS,
  ProvinceSort,
  ProvinceViewMode,
  ThemeMode,
} from '../models/app.models';

@Injectable({
  providedIn: 'root',
})
export class PreferencesService {
  private readonly state = new BehaviorSubject<AppPreferences>({
    ...DEFAULT_PREFERENCES,
  });
  private readyPromise: Promise<void> | null = null;

  readonly preferences$: Observable<AppPreferences> = this.state.asObservable();

  get snapshot(): AppPreferences {
    return this.state.value;
  }

  async init(): Promise<void> {
    if (!this.readyPromise) {
      this.readyPromise = this.hydrate();
    }
    await this.readyPromise;
  }

  async setTheme(theme: ThemeMode): Promise<void> {
    await this.patch({ theme }, PREFERENCE_KEYS.theme, theme);
  }

  async setFavourites(favourites: string[]): Promise<void> {
    await this.patch({ favourites }, PREFERENCE_KEYS.favourites, favourites);
  }

  async toggleFavourite(pruid: string): Promise<void> {
    const current = this.snapshot.favourites;
    const next = current.includes(pruid)
      ? current.filter((id) => id !== pruid)
      : [...current, pruid];
    await this.setFavourites(next);
  }

  async setLastTab(lastTab: string): Promise<void> {
    await this.patch({ lastTab }, PREFERENCE_KEYS.lastTab, lastTab);
  }

  async setChartRange(chartRange: ChartRange): Promise<void> {
    await this.patch({ chartRange }, PREFERENCE_KEYS.chartRange, chartRange);
  }

  async setProvinceView(provinceView: ProvinceViewMode): Promise<void> {
    await this.patch(
      { provinceView },
      PREFERENCE_KEYS.provinceView,
      provinceView
    );
  }

  async setProvinceSort(provinceSort: ProvinceSort): Promise<void> {
    await this.patch(
      { provinceSort },
      PREFERENCE_KEYS.provinceSort,
      provinceSort
    );
  }

  async getJson<T>(key: string, fallback: T): Promise<T> {
    const raw = await this.read(key);
    if (raw === null) {
      return fallback;
    }

    try {
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  }

  async setJson<T>(key: string, value: T): Promise<void> {
    await this.write(key, JSON.stringify(value));
  }

  private async hydrate(): Promise<void> {
    const [theme, favourites, lastTab, chartRange, provinceView, provinceSort] =
      await Promise.all([
        this.getJson<ThemeMode>(PREFERENCE_KEYS.theme, DEFAULT_PREFERENCES.theme),
        this.getJson<string[]>(
          PREFERENCE_KEYS.favourites,
          DEFAULT_PREFERENCES.favourites
        ),
        this.getJson<string>(
          PREFERENCE_KEYS.lastTab,
          DEFAULT_PREFERENCES.lastTab
        ),
        this.getJson<ChartRange>(
          PREFERENCE_KEYS.chartRange,
          DEFAULT_PREFERENCES.chartRange
        ),
        this.getJson<ProvinceViewMode>(
          PREFERENCE_KEYS.provinceView,
          DEFAULT_PREFERENCES.provinceView
        ),
        this.getJson<ProvinceSort>(
          PREFERENCE_KEYS.provinceSort,
          DEFAULT_PREFERENCES.provinceSort
        ),
      ]);

    this.state.next({
      theme: this.isTheme(theme) ? theme : DEFAULT_PREFERENCES.theme,
      favourites: Array.isArray(favourites) ? favourites : [],
      lastTab: typeof lastTab === 'string' ? lastTab : DEFAULT_PREFERENCES.lastTab,
      chartRange: this.isChartRange(chartRange)
        ? chartRange
        : DEFAULT_PREFERENCES.chartRange,
      provinceView:
        provinceView === 'grid' || provinceView === 'list'
          ? provinceView
          : DEFAULT_PREFERENCES.provinceView,
      provinceSort: this.isProvinceSort(provinceSort)
        ? provinceSort
        : DEFAULT_PREFERENCES.provinceSort,
    });
  }

  private async patch<T>(
    partial: Partial<AppPreferences>,
    key: string,
    value: T
  ): Promise<void> {
    await this.init();
    this.state.next({ ...this.snapshot, ...partial });
    await this.setJson(key, value);
  }

  private async read(key: string): Promise<string | null> {
    try {
      const result = await Preferences.get({ key });
      if (result.value !== null) {
        return result.value;
      }
    } catch {
      // Fall through to localStorage when the native bridge is unavailable.
    }

    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  private async write(key: string, value: string): Promise<void> {
    try {
      await Preferences.set({ key, value });
    } catch {
      // Fall through to localStorage when the native bridge is unavailable.
    }

    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore quota or privacy-mode failures; in-memory state still updates.
    }
  }

  private isTheme(value: string): value is ThemeMode {
    return value === 'system' || value === 'light' || value === 'dark';
  }

  private isChartRange(value: string): value is ChartRange {
    return value === '30d' || value === '90d' || value === '1y' || value === 'all';
  }

  private isProvinceSort(value: string): value is ProvinceSort {
    return value === 'cases' || value === 'rate' || value === 'name';
  }
}
