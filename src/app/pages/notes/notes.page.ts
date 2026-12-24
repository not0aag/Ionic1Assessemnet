import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { Note } from '../../core/models/app.models';
import { NotesService } from '../../core/services/notes.service';

@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterLink],
  templateUrl: './notes.page.html',
  styleUrls: ['./notes.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotesPage {
  readonly notes$ = this.notes.notes$;

  constructor(private readonly notes: NotesService) {
    void this.notes.init();
  }

  linkFor(note: Note): string[] {
    if (note.targetType === 'province') {
      return ['/province', note.targetId];
    }
    if (note.targetType === 'vaccine') {
      return ['/vaccine', note.targetId];
    }
    return ['/tabs/settings'];
  }

  async remove(id: string): Promise<void> {
    await this.notes.remove(id);
  }

  trackNote(_index: number, note: Note): string {
    return note.id;
  }
}
