import { TestBed } from '@angular/core/testing';
import { PreferencesService } from './preferences.service';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let theme: ThemeService;

  beforeEach(async () => {
    localStorage.clear();
    document.documentElement.classList.remove('ion-palette-dark');
    document.body.classList.remove('dark');
    TestBed.configureTestingModule({});
    await TestBed.inject(PreferencesService).init();
    theme = TestBed.inject(ThemeService);
    await theme.init();
  });

  it('applies the dark palette class', async () => {
    await theme.setMode('dark');
    expect(document.documentElement.classList.contains('ion-palette-dark')).toBeTrue();
    expect(document.body.classList.contains('dark')).toBeTrue();
  });
});
