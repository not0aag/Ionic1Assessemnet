import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-state-panel',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './state-panel.component.html',
  styleUrls: ['./state-panel.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatePanelComponent {
  @Input() kind: 'loading' | 'error' | 'empty' = 'loading';
  @Input() title = '';
  @Input() message = '';
  @Output() retry = new EventEmitter<void>();
}
