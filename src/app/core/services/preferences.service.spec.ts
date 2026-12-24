import { TestBed } from '@angular/core/testing';
import { PREFERENCE_KEYS } from '../models/app.models';
import { PreferencesService } from './preferences.service';

describe('PreferencesService', () => {
  let service: PreferencesService;

  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(PreferencesService);
    await service.init();
  });

  it('persists theme and favourites', async () => {
    await service.setTheme('dark');
    await service.toggleFavourite('35');
    expect(service.snapshot.theme).toBe('dark');
    expect(service.snapshot.favourites).toEqual(['35']);
    expect(localStorage.getItem(PREFERENCE_KEYS.theme)).toContain('dark');
  });
});
