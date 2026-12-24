import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { formatDelta, formatNumber } from '../../../core/utils/format';

@Component({
  selector: 'app-kpi-tile',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './kpi-tile.component.html',
  styleUrls: ['./kpi-tile.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KpiTileComponent implements OnChanges {
  @Input({ required: true }) label = '';
  @Input() value: number | null = null;
  @Input() digits = 0;
  @Input() delta: number | null = null;
  @Input() hint = '';
  @Input() icon = 'pulse-outline';
  @Input() tone: 'primary' | 'danger' | 'warning' | 'success' = 'primary';
  @Input() suffix = '';

  displayValue = '—';
  deltaLabel = 'No prior period';
  animating = false;

  get shownValue(): string {
    if (this.animating) {
      return this.displayValue;
    }
    return `${formatNumber(this.value, this.digits)}${
      this.value === null ? '' : this.suffix
    }`;
  }

  constructor(private readonly cdr: ChangeDetectorRef) {}

  ngOnChanges(_changes: SimpleChanges): void {
    this.displayValue = `${formatNumber(this.value, this.digits)}${
      this.value === null ? '' : this.suffix
    }`;
    this.deltaLabel = formatDelta(this.delta);
    this.animateIfAllowed();
  }

  get deltaDirection(): 'up' | 'down' | 'flat' {
    if (this.delta === null || this.delta === 0) {
      return 'flat';
    }
    return this.delta > 0 ? 'up' : 'down';
  }

  private animateIfAllowed(): void {
    if (
      this.value === null ||
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      this.animating = false;
      return;
    }

    this.animating = true;
    const target = this.value;
    const digits = this.digits;
    const suffix = this.suffix;
    const start = performance.now();
    const duration = 500;

    const tick = (now: number): void => {
      const progress = Math.min(1, (now - start) / duration);
      const current = target * progress;
      this.displayValue = `${formatNumber(current, digits)}${suffix}`;
      this.cdr.markForCheck();
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        this.displayValue = `${formatNumber(target, digits)}${suffix}`;
        this.animating = false;
        this.cdr.markForCheck();
      }
    };

    requestAnimationFrame(tick);
  }
}
