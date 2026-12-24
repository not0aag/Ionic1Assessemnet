import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { map } from 'rxjs';
import { DataService } from '../../core/services/data.service';
import { latestOntarioSnapshot } from '../../core/mappers/ontario.mapper';
import { resolveOntarioDeaths } from '../../core/utils/metrics';
import { formatDisplayDate } from '../../core/utils/dates';
import { KpiTileComponent } from '../../shared/components/kpi-tile/kpi-tile.component';
import { StatePanelComponent } from '../../shared/components/state-panel/state-panel.component';

@Component({
  selector: 'app-status-cases',
  standalone: true,
  imports: [CommonModule, IonicModule, KpiTileComponent, StatePanelComponent],
  templateUrl: './status-cases.component.html',
  styleUrls: ['./status-cases.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatusCasesComponent {
  readonly vm$ = this.data.ontarioState$.pipe(
    map((state) => {
      const latest = latestOntarioSnapshot(state.data);
      const previous =
        state.data.length > 1 ? state.data[state.data.length - 2] ?? null : null;
      const deaths = latest
        ? resolveOntarioDeaths(latest.deaths, latest.deathsNewMethodology)
        : null;
      const previousDeaths = previous
        ? resolveOntarioDeaths(previous.deaths, previous.deathsNewMethodology)
        : null;

      return {
        state,
        latest,
        previous,
        deaths,
        previousDeaths,
        asOf: formatDisplayDate(latest?.date),
      };
    })
  );

  constructor(private readonly data: DataService) {}

  retry(): void {
    this.data.retryOntario();
  }

  delta(current: number | null, previous: number | null): number | null {
    if (current === null || previous === null) {
      return null;
    }
    return current - previous;
  }
}
