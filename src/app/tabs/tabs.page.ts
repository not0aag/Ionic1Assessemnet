import { Component } from '@angular/core';
import { HapticsService } from '../core/services/haptics.service';
import { PreferencesService } from '../core/services/preferences.service';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  standalone: false,
})
export class TabsPage {
  constructor(
    private readonly preferences: PreferencesService,
    private readonly haptics: HapticsService
  ) {}

  async onTabChange(event: { tab: string }): Promise<void> {
    await this.preferences.setLastTab(event.tab);
    await this.haptics.selection();
  }
}
