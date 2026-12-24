import { TestBed } from '@angular/core/testing';
import { NotesService } from './notes.service';
import { PreferencesService } from './preferences.service';

describe('NotesService', () => {
  let notes: NotesService;

  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    notes = TestBed.inject(NotesService);
    await TestBed.inject(PreferencesService).init();
    await notes.init();
  });

  it('creates, updates, and deletes notes', async () => {
    const created = await notes.create({
      targetType: 'province',
      targetId: '35',
      title: 'Ontario',
      body: 'Watch ICU',
    });
    expect(notes.snapshot.length).toBe(1);

    await notes.update(created.id, { body: 'Updated' });
    expect(notes.snapshot[0]?.body).toBe('Updated');

    await notes.remove(created.id);
    expect(notes.snapshot.length).toBe(0);
  });
});
