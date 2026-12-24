import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { ThemeMode } from '../../core/models/app.models';
import { PreferencesService } from '../../core/services/preferences.service';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterLink],
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsPage {
  readonly prefs$ = this.preferences.preferences$;
  readonly theme$ = this.theme.mode$;

  constructor(
    private readonly preferences: PreferencesService,
    private readonly theme: ThemeService
  ) {}

  async onTheme(event: CustomEvent): Promise<void> {
    const mode = event.detail?.value as ThemeMode | undefined;
    if (mode) {
      await this.theme.setMode(mode);
    }
  }
}
