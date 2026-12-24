import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { map } from 'rxjs';
import { latestVaccineSnapshot } from '../../core/mappers/vaccine.mapper';
import { DataService } from '../../core/services/data.service';
import { formatDisplayDate } from '../../core/utils/dates';
import { KpiTileComponent } from '../../shared/components/kpi-tile/kpi-tile.component';
import { StatePanelComponent } from '../../shared/components/state-panel/state-panel.component';

@Component({
  selector: 'app-vaccination-summary',
  standalone: true,
  imports: [CommonModule, KpiTileComponent, StatePanelComponent],
  templateUrl: './vaccination-summary.component.html',
  styleUrls: ['./vaccination-summary.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VaccinationSummaryComponent {
  readonly vm$ = this.data.vaccineState$.pipe(
    map((state) => {
      const latest = latestVaccineSnapshot(state.data);
      const previous =
        state.data.length > 1 ? state.data[state.data.length - 2] ?? null : null;
      return {
        state,
        latest,
        previous,
        asOf: formatDisplayDate(latest?.date),
      };
    })
  );

  constructor(private readonly data: DataService) {}

  retry(): void {
    this.data.retryVaccine();
  }

  delta(current: number | null, previous: number | null): number | null {
    if (current === null || previous === null) {
      return null;
    }
    return current - previous;
  }
}
