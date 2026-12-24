import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ThemeMode } from '../models/app.models';
import { PreferencesService } from './preferences.service';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly modeSubject = new BehaviorSubject<ThemeMode>('system');
  private readonly darkSubject = new BehaviorSubject<boolean>(false);
  private media: MediaQueryList | null = null;
  private initialized = false;

  readonly mode$: Observable<ThemeMode> = this.modeSubject.asObservable();
  readonly isDark$: Observable<boolean> = this.darkSubject.asObservable();

  constructor(private readonly preferences: PreferencesService) {}

  get mode(): ThemeMode {
    return this.modeSubject.value;
  }

  get isDark(): boolean {
    return this.darkSubject.value;
  }

  async init(): Promise<void> {
    if (this.initialized) {
      return;
    }

    await this.preferences.init();
    this.media = window.matchMedia('(prefers-color-scheme: dark)');
    this.media.addEventListener('change', this.onSystemChange);
    this.apply(this.preferences.snapshot.theme);
    this.initialized = true;
  }

  async setMode(mode: ThemeMode): Promise<void> {
    await this.preferences.setTheme(mode);
    this.apply(mode);
  }

  apply(mode: ThemeMode): void {
    const dark = this.resolveDark(mode);
    document.documentElement.classList.toggle('ion-palette-dark', dark);
    document.body.classList.toggle('dark', dark);
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
    this.modeSubject.next(mode);
    this.darkSubject.next(dark);
  }

  private readonly onSystemChange = (): void => {
    if (this.modeSubject.value === 'system') {
      this.apply('system');
    }
  };

  private resolveDark(mode: ThemeMode): boolean {
    if (mode === 'dark') {
      return true;
    }
    if (mode === 'light') {
      return false;
    }
    return this.media?.matches ?? window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
}
