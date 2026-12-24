import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { map } from 'rxjs';
import {
  canadaSeries,
  lastReported,
  latestSnapshot,
  previousReported,
  previousSnapshot,
} from '../../core/utils/canada-query';
import { DataService } from '../../core/services/data.service';
import { formatDisplayDate } from '../../core/utils/dates';
import { KpiTileComponent } from '../../shared/components/kpi-tile/kpi-tile.component';
import { StatePanelComponent } from '../../shared/components/state-panel/state-panel.component';

@Component({
  selector: 'app-key-updates',
  standalone: true,
  imports: [CommonModule, KpiTileComponent, StatePanelComponent],
  templateUrl: './key-updates.component.html',
  styleUrls: ['./key-updates.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KeyUpdatesComponent {
  readonly vm$ = this.data.canadaState$.pipe(
    map((state) => {
      const series = canadaSeries(state.data);
      const latest = latestSnapshot(series);
      const previous = previousSnapshot(series);
      const cases = lastReported(series, (row) => row.totalCases);
      const previousCases = previousReported(series, (row) => row.totalCases);
      const avgCases = lastReported(series, (row) => row.avgCasesLast7);
      const previousAvgCases = previousReported(
        series,
        (row) => row.avgCasesLast7
      );
      return {
        state,
        latest,
        previous,
        cases,
        previousCases,
        avgCases,
        previousAvgCases,
        asOf: formatDisplayDate(latest?.date),
        casesAsOf: formatDisplayDate(cases.row?.date),
      };
    })
  );

  constructor(private readonly data: DataService) {}

  retry(): void {
    this.data.retryCanada();
  }

  delta(current: number | null, previous: number | null): number | null {
    if (current === null || previous === null) {
      return null;
    }
    return current - previous;
  }
}
