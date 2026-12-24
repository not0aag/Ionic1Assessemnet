import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-sparkline',
  standalone: true,
  imports: [CommonModule],
  template: `
    <svg
      class="spark"
      viewBox="0 0 240 64"
      role="img"
      [attr.aria-label]="label"
    >
      <polyline
        fill="none"
        [attr.stroke]="stroke"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
        [attr.points]="points"
      ></polyline>
    </svg>
  `,
  styles: [
    `
      .spark {
        width: 100%;
        height: 64px;
        display: block;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SparklineComponent {
  @Input() values: Array<number | null> = [];
  @Input() label = 'Trend sparkline';
  @Input() stroke = 'var(--ion-color-primary)';

  get points(): string {
    const numeric = this.values.filter((value): value is number => value !== null);
    if (numeric.length === 0) {
      return '';
    }

    const min = Math.min(...numeric);
    const max = Math.max(...numeric);
    const span = max - min || 1;

    return this.values
      .map((value, index) => {
        const x = (index / Math.max(this.values.length - 1, 1)) * 240;
        const y = value === null ? 32 : 56 - ((value - min) / span) * 48;
        return `${x},${y}`;
      })
      .join(' ');
  }
}
