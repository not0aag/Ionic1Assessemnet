import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { BehaviorSubject, combineLatest, map } from 'rxjs';
import { ChartRange, Note } from '../../core/models/app.models';
import { DataService } from '../../core/services/data.service';
import { NotesService } from '../../core/services/notes.service';
import { PreferencesService } from '../../core/services/preferences.service';
import {
  canadaSeries,
  lastReported,
  previousReported,
  previousSnapshot,
  seriesForRegion,
  withLastReportedMetrics,
} from '../../core/utils/canada-query';
import { downsample, lineDataset, tableRows } from '../../core/utils/chart-data';
import { chartPalette } from '../../core/utils/chart-theme';
import { filterByRange, formatDisplayDate } from '../../core/utils/dates';
import { ChartCardComponent } from '../../shared/components/chart-card/chart-card.component';
import { KpiTileComponent } from '../../shared/components/kpi-tile/kpi-tile.component';
import { NoteEditorComponent } from '../../shared/components/note-editor/note-editor.component';
import { StatePanelComponent } from '../../shared/components/state-panel/state-panel.component';
import { TimeRangeComponent } from '../../shared/components/time-range/time-range.component';

@Component({
  selector: 'app-province-detail',
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    ChartCardComponent,
    KpiTileComponent,
    NoteEditorComponent,
    StatePanelComponent,
    TimeRangeComponent,
  ],
  templateUrl: './province-detail.page.html',
  styleUrls: ['./province-detail.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProvinceDetailPage {
  range: ChartRange = this.preferences.snapshot.chartRange;
  private readonly range$ = new BehaviorSubject<ChartRange>(this.range);
  notes: Note[] = [];

  readonly vm$ = combineLatest([
    this.data.canadaState$,
    this.route.paramMap,
    this.range$,
    this.notesService.notes$,
  ]).pipe(
    map(([state, params, range, notes]) => {
      const pruid = params.get('pruid') ?? '';
      const series = seriesForRegion(state.data, pruid);
      const national = canadaSeries(state.data);
      const latest = withLastReportedMetrics(series);
      const previousCases = previousReported(series, (row) => row.totalCases);
      const previous = previousSnapshot(series);
      const ranged = downsample(filterByRange(series, range));
      const palette = chartPalette();
      const labels = ranged.map((row) => row.date);
      const cases = ranged.map((row) => row.avgCasesLast7);
      const deaths = ranged.map((row) => row.avgDeathsLast7);
      const nationalLatest = lastReported(national, (row) => row.totalCases);

      this.notes = notes.filter(
        (note) => note.targetType === 'province' && note.targetId === pruid
      );

      return {
        state,
        pruid,
        series,
        latest,
        previous,
        previousCases,
        labels,
        cases,
        deaths,
        nationalLatest,
        asOf: formatDisplayDate(latest?.date),
        datasets: [
          lineDataset('7-day avg cases', cases, palette.primary),
          lineDataset('7-day avg deaths', deaths, palette.deaths, false, 'y1'),
        ],
        rows: tableRows(labels, [cases, deaths], [1, 1]),
        notes: this.notes,
      };
    })
  );

  constructor(
    private readonly data: DataService,
    private readonly route: ActivatedRoute,
    private readonly preferences: PreferencesService,
    private readonly notesService: NotesService
  ) {
    void this.notesService.init();
  }

  retry(): void {
    this.data.retryCanada();
  }

  delta(current: number | null, previous: number | null): number | null {
    if (current === null || previous === null) {
      return null;
    }
    return current - previous;
  }

  async onRange(range: ChartRange): Promise<void> {
    this.range = range;
    this.range$.next(range);
    await this.preferences.setChartRange(range);
  }

  async saveNote(
    pruid: string,
    name: string,
    payload: { title: string; body: string }
  ): Promise<void> {
    await this.notesService.create({
      targetType: 'province',
      targetId: pruid,
      title: payload.title || name,
      body: payload.body,
    });
  }

  async removeNote(id: string): Promise<void> {
    await this.notesService.remove(id);
  }
}
