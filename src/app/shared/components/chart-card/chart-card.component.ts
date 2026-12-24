import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnChanges,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { IonicModule } from '@ionic/angular';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { ThemeService } from '../../../core/services/theme.service';
import { chartPalette } from '../../../core/utils/chart-theme';

export interface ChartTableRow {
  label: string;
  values: Array<string | number | null>;
}

@Component({
  selector: 'app-chart-card',
  standalone: true,
  imports: [CommonModule, IonicModule, BaseChartDirective],
  templateUrl: './chart-card.component.html',
  styleUrls: ['./chart-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartCardComponent implements OnChanges {
  @Input({ required: true }) title = '';
  @Input() summary = '';
  @Input() type: ChartType = 'line';
  @Input() labels: string[] = [];
  @Input() datasets: ChartData['datasets'] = [];
  @Input() columns: string[] = [];
  @Input() rows: ChartTableRow[] = [];

  showTable = false;
  data: ChartData = { labels: [], datasets: [] };
  options: ChartConfiguration['options'] = {};

  constructor(
    private readonly theme: ThemeService,
    private readonly cdr: ChangeDetectorRef
  ) {
    this.theme.isDark$.pipe(takeUntilDestroyed()).subscribe(() => {
      this.applyChartTheme();
      this.cdr.markForCheck();
    });
  }

  ngOnChanges(): void {
    this.applyChartTheme();
  }

  private applyChartTheme(): void {
    const palette = chartPalette();
    const usesSecondaryAxis = this.datasets.some(
      (dataset) => 'yAxisID' in dataset && dataset.yAxisID === 'y1'
    );

    this.data = {
      labels: this.labels,
      datasets: this.datasets,
    };
    this.options = {
      responsive: true,
      maintainAspectRatio: false,
      color: palette.text,
      plugins: {
        legend: {
          labels: {
            color: palette.text,
            boxWidth: 18,
          },
        },
        tooltip: { enabled: true },
      },
      scales: {
        x: {
          ticks: { color: palette.muted },
          grid: { color: palette.grid },
        },
        y: {
          ticks: { color: palette.muted },
          grid: { color: palette.grid },
        },
        ...(usesSecondaryAxis
          ? {
              y1: {
                position: 'right' as const,
                ticks: { color: palette.muted },
                grid: { drawOnChartArea: false },
              },
            }
          : {}),
      },
    };
  }
}
