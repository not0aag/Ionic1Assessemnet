import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { combineLatest, map } from 'rxjs';
import { Note } from '../../core/models/app.models';
import { findVaccineByDate } from '../../core/mappers/vaccine.mapper';
import { DataService } from '../../core/services/data.service';
import { NotesService } from '../../core/services/notes.service';
import { formatDisplayDate } from '../../core/utils/dates';
import { formatNumber } from '../../core/utils/format';
import { NoteEditorComponent } from '../../shared/components/note-editor/note-editor.component';
import { StatePanelComponent } from '../../shared/components/state-panel/state-panel.component';

@Component({
  selector: 'app-vaccine-detail',
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    NoteEditorComponent,
    StatePanelComponent,
  ],
  templateUrl: './vaccine-detail.page.html',
  styleUrls: ['./vaccine-detail.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VaccineDetailPage {
  readonly vm$ = combineLatest([
    this.data.vaccineState$,
    this.route.paramMap,
    this.notes.notes$,
  ]).pipe(
    map(([state, params, notes]) => {
      const date = params.get('date') ?? '';
      const record = findVaccineByDate(state.data, date);
      return {
        state,
        date,
        record,
        asOf: formatDisplayDate(record?.date),
        notes: notes.filter(
          (note: Note) => note.targetType === 'vaccine' && note.targetId === date
        ),
      };
    })
  );

  constructor(
    private readonly data: DataService,
    private readonly route: ActivatedRoute,
    private readonly notes: NotesService
  ) {
    void this.notes.init();
  }

  formatNumber = formatNumber;

  retry(): void {
    this.data.retryVaccine();
  }

  async saveNote(date: string, payload: { title: string; body: string }): Promise<void> {
    await this.notes.create({
      targetType: 'vaccine',
      targetId: date,
      title: payload.title,
      body: payload.body,
    });
  }

  async removeNote(id: string): Promise<void> {
    await this.notes.remove(id);
  }
}
