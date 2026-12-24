import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { BehaviorSubject, combineLatest, map } from 'rxjs';
import { KeyUpdatesComponent } from '../../components/key-updates/key-updates.component';
import { ChartRange } from '../../core/models/app.models';
import { DataService } from '../../core/services/data.service';
import { PreferencesService } from '../../core/services/preferences.service';
import { canadaSeries } from '../../core/utils/canada-query';
import { filterByRange } from '../../core/utils/dates';
import { chartPalette } from '../../core/utils/chart-theme';
import { downsample, lineDataset, tableRows } from '../../core/utils/chart-data';
import { ChartCardComponent } from '../../shared/components/chart-card/chart-card.component';
import { SparklineComponent } from '../../shared/components/sparkline/sparkline.component';
import { TimeRangeComponent } from '../../shared/components/time-range/time-range.component';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    RouterLink,
    KeyUpdatesComponent,
    ChartCardComponent,
    SparklineComponent,
    TimeRangeComponent,
  ],
  templateUrl: './overview.page.html',
  styleUrls: ['./overview.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewPage {
  range: ChartRange = this.preferences.snapshot.chartRange;
  private readonly range$ = new BehaviorSubject<ChartRange>(this.range);

  readonly vm$ = combineLatest([this.data.canadaState$, this.range$]).pipe(
    map(([state, range]) => {
      const series = canadaSeries(state.data);
      const ranged = downsample(filterByRange(series, range));
      const lastTwelveCases = series
        .filter((row) => row.avgCasesLast7 !== null)
        .slice(-12);
      const lastTwelveDeaths = series.slice(-12);
      const palette = chartPalette();
      const labels = ranged.map((row) => row.date);
      const cases = ranged.map((row) => row.avgCasesLast7);
      const deaths = ranged.map((row) => row.avgDeathsLast7);

      return {
        state,
        labels,
        cases,
        deaths,
        casesMissing: cases.every((value) => value === null),
        sparkCases: lastTwelveCases.map((row) => row.avgCasesLast7),
        sparkDeaths: lastTwelveDeaths.map((row) => row.avgDeathsLast7),
        datasets: [
          lineDataset('7-day avg cases', cases, palette.primary),
          lineDataset('7-day avg deaths', deaths, palette.deaths, false, 'y1'),
        ],
        rows: tableRows(labels, [cases, deaths], [1, 1]),
      };
    })
  );

  constructor(
    private readonly data: DataService,
    private readonly preferences: PreferencesService
  ) {}

  async onRange(range: ChartRange): Promise<void> {
    this.range = range;
    this.range$.next(range);
    await this.preferences.setChartRange(range);
  }
}
