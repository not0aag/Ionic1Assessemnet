import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'overview',
        loadComponent: () =>
          import('../pages/overview/overview.page').then((m) => m.OverviewPage),
      },
      {
        path: 'provinces',
        loadComponent: () =>
          import('../pages/provinces/provinces.page').then((m) => m.ProvincesPage),
      },
      {
        path: 'ontario',
        loadComponent: () =>
          import('../pages/ontario/ontario.page').then((m) => m.OntarioPage),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('../pages/settings/settings.page').then((m) => m.SettingsPage),
      },
      {
        path: 'tab1',
        redirectTo: 'overview',
        pathMatch: 'full',
      },
      {
        path: 'tab2',
        redirectTo: 'ontario',
        pathMatch: 'full',
      },
      {
        path: '',
        redirectTo: 'overview',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/tabs/overview',
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class TabsPageRoutingModule {}
