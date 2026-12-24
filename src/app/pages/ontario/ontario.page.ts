import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { IonicModule } from '@ionic/angular';
import { BehaviorSubject, combineLatest, map } from 'rxjs';
import { StatusCasesComponent } from '../../components/status-cases/status-cases.component';
import { VaccinationSummaryComponent } from '../../components/vaccination-summary/vaccination-summary.component';
import { ChartRange, OntarioSegment } from '../../core/models/app.models';
import { VaccineSnapshot } from '../../core/models/vaccine.models';
import { DataService } from '../../core/services/data.service';
import { HapticsService } from '../../core/services/haptics.service';
import { PreferencesService } from '../../core/services/preferences.service';
import {
  barDataset,
  downsample,
  lineDataset,
  tableRows,
} from '../../core/utils/chart-data';
import { chartPalette } from '../../core/utils/chart-theme';
import { filterByRange } from '../../core/utils/dates';
import { formatNumber } from '../../core/utils/format';
import { filterVaccineRecords } from '../../core/utils/vaccine-query';
import { ChartCardComponent } from '../../shared/components/chart-card/chart-card.component';
import { StatePanelComponent } from '../../shared/components/state-panel/state-panel.component';
import { TimeRangeComponent } from '../../shared/components/time-range/time-range.component';

@Component({
  selector: 'app-ontario',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterLink,
    ScrollingModule,
    StatusCasesComponent,
    VaccinationSummaryComponent,
    ChartCardComponent,
    StatePanelComponent,
    TimeRangeComponent,
  ],
  templateUrl: './ontario.page.html',
  styleUrls: ['./ontario.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OntarioPage {
  segment: OntarioSegment = 'cases';
  range: ChartRange = this.preferences.snapshot.chartRange;
  query = '';
  startDate = '';
  endDate = '';

  private readonly segment$ = new BehaviorSubject<OntarioSegment>('cases');
  private readonly range$ = new BehaviorSubject<ChartRange>(this.range);
  private readonly filters$ = new BehaviorSubject({
    query: '',
    startDate: '',
    endDate: '',
  });

  readonly vm$ = combineLatest([
    this.data.ontarioState$,
    this.data.vaccineState$,
    this.segment$,
    this.range$,
    this.filters$,
  ]).pipe(
    map(([ontario, vaccine, segment, range, filters]) => {
      const palette = chartPalette();
      const caseRows = downsample(filterByRange(ontario.data, range));
      const hospitalRows = caseRows;
      const vaxRows = downsample(filterByRange(vaccine.data, range));
      const filteredVaccines = filterVaccineRecords(vaccine.data, {
        query: filters.query,
        startDate: filters.startDate || null,
        endDate: filters.endDate || null,
      });

      const caseLabels = caseRows.map((row) => row.date);
      const positives = caseRows.map((row) => row.confirmedPositive);
      const totalCases = caseRows.map((row) => row.totalCases);
      const resolved = caseRows.map((row) => row.resolved);
      const deaths = caseRows.map(
        (row) => row.deaths ?? row.deathsNewMethodology
      );
      const newDeaths = caseRows.map((row) => row.newlyReportedDeaths);
      const percent = caseRows.map((row) => row.percentPositiveLastDay);
      const hospital = hospitalRows.map((row) => row.hospitalized);
      const icu = hospitalRows.map((row) => row.icu);
      const vents = hospitalRows.map((row) => row.icuVentilator);
      const vaxLabels = vaxRows.map((row) => row.date);
      const totalDoses = vaxRows.map((row) => row.totalDoses);
      const dailyDoses = vaxRows.map((row) => row.dailyDoses);

      return {
        ontario,
        vaccine,
        segment,
        filteredVaccines,
        caseChart: {
          labels: caseLabels,
          datasets: [
            lineDataset('Total cases', totalCases, palette.primary),
            lineDataset('Resolved', resolved, palette.recovered),
            lineDataset('Deaths', deaths, palette.deaths, false, 'y1'),
          ],
          rows: tableRows(caseLabels, [totalCases, resolved, deaths]),
        },
        dailyChartCases: {
          labels: caseLabels,
          datasets: [lineDataset('Confirmed positive', positives, palette.primary)],
          rows: tableRows(caseLabels, [positives]),
        },
        dailyOutcomeChart: {
          labels: caseLabels,
          datasets: [
            lineDataset('Newly reported deaths', newDeaths, palette.deaths),
            lineDataset('% positive', percent, palette.hospital, false, 'y1'),
          ],
          rows: tableRows(caseLabels, [newDeaths, percent], [0, 1]),
        },
        hospitalChart: {
          labels: caseLabels,
          datasets: [
            lineDataset('Hospitalized', hospital, palette.hospital),
            lineDataset('ICU', icu, palette.deaths),
            lineDataset('Ventilators', vents, palette.primary),
          ],
          rows: tableRows(caseLabels, [hospital, icu, vents]),
        },
        vaxChart: {
          labels: vaxLabels,
          datasets: [
            lineDataset('Cumulative doses', totalDoses, palette.recovered, true),
          ],
          rows: tableRows(vaxLabels, [totalDoses]),
        },
        dailyChart: {
          labels: vaxLabels,
          datasets: [barDataset('Daily doses', dailyDoses, palette.primary)],
          rows: tableRows(vaxLabels, [dailyDoses]),
        },
      };
    })
  );

  constructor(
    private readonly data: DataService,
    private readonly preferences: PreferencesService,
    private readonly haptics: HapticsService
  ) {}

  formatNumber = formatNumber;

  async onSegment(event: CustomEvent): Promise<void> {
    const segment = event.detail?.value as OntarioSegment | undefined;
    if (!segment) {
      return;
    }
    this.segment = segment;
    this.segment$.next(segment);
    await this.haptics.selection();
  }

  async onRange(range: ChartRange): Promise<void> {
    this.range = range;
    this.range$.next(range);
    await this.preferences.setChartRange(range);
  }

  onFilters(): void {
    this.filters$.next({
      query: this.query,
      startDate: this.startDate,
      endDate: this.endDate,
    });
  }

  retryOntario(): void {
    this.data.retryOntario();
  }

  retryVaccine(): void {
    this.data.retryVaccine();
  }

  trackVaccine(_index: number, row: VaccineSnapshot): string {
    return row.date;
  }
}
