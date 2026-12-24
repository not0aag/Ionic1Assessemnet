import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { BehaviorSubject, combineLatest, map } from 'rxjs';
import { ProvinceSort, ProvinceViewMode } from '../../core/models/app.models';
import { RegionSnapshot } from '../../core/models/canada.models';
import { DataService } from '../../core/services/data.service';
import { HapticsService } from '../../core/services/haptics.service';
import { PreferencesService } from '../../core/services/preferences.service';
import {
  latestProvinceSnapshots,
  sortProvinces,
} from '../../core/utils/canada-query';
import { formatNumber, formatRate } from '../../core/utils/format';
import { StatePanelComponent } from '../../shared/components/state-panel/state-panel.component';

@Component({
  selector: 'app-provinces',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterLink,
    StatePanelComponent,
  ],
  templateUrl: './provinces.page.html',
  styleUrls: ['./provinces.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProvincesPage {
  query = '';
  sort: ProvinceSort = this.preferences.snapshot.provinceSort;
  view: ProvinceViewMode = this.preferences.snapshot.provinceView;

  private readonly query$ = new BehaviorSubject<string>('');
  private readonly sort$ = new BehaviorSubject<ProvinceSort>(this.sort);
  private readonly view$ = new BehaviorSubject<ProvinceViewMode>(this.view);

  readonly vm$ = combineLatest([
    this.data.canadaState$,
    this.preferences.preferences$,
    this.query$,
    this.sort$,
    this.view$,
  ]).pipe(
    map(([state, prefs, query, sort, view]) => {
      const latest = latestProvinceSnapshots(state.data);
      return {
        state,
        prefs,
        view,
        rows: sortProvinces(latest, sort, prefs.favourites, query),
      };
    })
  );

  constructor(
    private readonly data: DataService,
    private readonly preferences: PreferencesService,
    private readonly haptics: HapticsService
  ) {}

  formatNumber = formatNumber;
  formatRate = formatRate;

  retry(): void {
    this.data.retryCanada();
  }

  onQuery(value: string | null | undefined): void {
    this.query = value ?? '';
    this.query$.next(this.query);
  }

  async onSortChange(event: CustomEvent): Promise<void> {
    const sort = event.detail?.value as ProvinceSort | undefined;
    if (!sort) {
      return;
    }
    this.sort = sort;
    this.sort$.next(sort);
    await this.preferences.setProvinceSort(sort);
    await this.haptics.selection();
  }

  async toggleView(): Promise<void> {
    this.view = this.view === 'list' ? 'grid' : 'list';
    this.view$.next(this.view);
    await this.preferences.setProvinceView(this.view);
    await this.haptics.selection();
  }

  async toggleFavourite(pruid: string, event: Event): Promise<void> {
    event.preventDefault();
    event.stopPropagation();
    await this.preferences.toggleFavourite(pruid);
    await this.haptics.selection();
  }

  trackProvince(_index: number, row: RegionSnapshot): string {
    return row.pruid;
  }
}
