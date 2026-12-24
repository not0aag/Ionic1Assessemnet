import { Component } from '@angular/core';
import { NotesService } from './core/services/notes.service';
import { PreferencesService } from './core/services/preferences.service';
import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(
    preferences: PreferencesService,
    theme: ThemeService,
    notes: NotesService
  ) {
    void preferences.init();
    void theme.init();
    void notes.init();
  }
}
