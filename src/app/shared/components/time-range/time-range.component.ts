import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { ChartRange } from '../../../core/models/app.models';

@Component({
  selector: 'app-time-range',
  standalone: true,
  imports: [CommonModule, IonicModule],
  template: `
    <ion-segment
      [value]="value"
      (ionChange)="onChange($event)"
      aria-label="Chart time range"
    >
      <ion-segment-button value="30d"><ion-label>30d</ion-label></ion-segment-button>
      <ion-segment-button value="90d"><ion-label>90d</ion-label></ion-segment-button>
      <ion-segment-button value="1y"><ion-label>1y</ion-label></ion-segment-button>
      <ion-segment-button value="all"><ion-label>All</ion-label></ion-segment-button>
    </ion-segment>
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
      }
      ion-segment {
        width: 100%;
      }
      ion-segment-button {
        min-width: 0;
        --padding-start: 4px;
        --padding-end: 4px;
        font-size: 0.82rem;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimeRangeComponent {
  @Input() value: ChartRange = '90d';
  @Output() valueChange = new EventEmitter<ChartRange>();

  onChange(event: CustomEvent): void {
    const next = event.detail?.value as ChartRange | undefined;
    if (next) {
      this.valueChange.emit(next);
    }
  }
}
