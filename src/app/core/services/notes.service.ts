import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Note, PREFERENCE_KEYS } from '../models/app.models';
import { PreferencesService } from './preferences.service';

@Injectable({
  providedIn: 'root',
})
export class NotesService {
  private readonly notesSubject = new BehaviorSubject<Note[]>([]);
  private readyPromise: Promise<void> | null = null;

  readonly notes$: Observable<Note[]> = this.notesSubject.asObservable();

  constructor(private readonly preferences: PreferencesService) {}

  get snapshot(): Note[] {
    return this.notesSubject.value;
  }

  async init(): Promise<void> {
    if (!this.readyPromise) {
      this.readyPromise = this.hydrate();
    }
    await this.readyPromise;
  }

  notesFor(targetType: Note['targetType'], targetId: string): Note[] {
    return this.snapshot.filter(
      (note) => note.targetType === targetType && note.targetId === targetId
    );
  }

  async create(
    input: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<Note> {
    await this.init();
    const now = new Date().toISOString();
    const note: Note = {
      ...input,
      id: this.createId(),
      createdAt: now,
      updatedAt: now,
    };
    await this.persist([note, ...this.snapshot]);
    return note;
  }

  async update(
    id: string,
    changes: Partial<Pick<Note, 'title' | 'body'>>
  ): Promise<Note | null> {
    await this.init();
    const existing = this.snapshot.find((note) => note.id === id);
    if (!existing) {
      return null;
    }

    const updated: Note = {
      ...existing,
      ...changes,
      updatedAt: new Date().toISOString(),
    };
    await this.persist(
      this.snapshot.map((note) => (note.id === id ? updated : note))
    );
    return updated;
  }

  async remove(id: string): Promise<void> {
    await this.init();
    await this.persist(this.snapshot.filter((note) => note.id !== id));
  }

  private async hydrate(): Promise<void> {
    const notes = await this.preferences.getJson<Note[]>(
      PREFERENCE_KEYS.notes,
      []
    );
    this.notesSubject.next(Array.isArray(notes) ? notes : []);
  }

  private async persist(notes: Note[]): Promise<void> {
    this.notesSubject.next(notes);
    await this.preferences.setJson(PREFERENCE_KEYS.notes, notes);
  }

  private createId(): string {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      return crypto.randomUUID();
    }
    return `note-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }
}
