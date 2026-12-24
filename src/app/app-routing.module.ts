import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.module').then((m) => m.TabsPageModule),
  },
  {
    path: 'province/:pruid',
    loadComponent: () =>
      import('./pages/province-detail/province-detail.page').then(
        (m) => m.ProvinceDetailPage
      ),
  },
  {
    path: 'vaccine/:date',
    loadComponent: () =>
      import('./pages/vaccine-detail/vaccine-detail.page').then(
        (m) => m.VaccineDetailPage
      ),
  },
  {
    path: 'notes',
    loadComponent: () =>
      import('./pages/notes/notes.page').then((m) => m.NotesPage),
  },
  {
    path: 'detail',
    redirectTo: '/tabs/ontario',
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
