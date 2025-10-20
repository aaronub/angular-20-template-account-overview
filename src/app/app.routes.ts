import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'account-overview',
    pathMatch: 'full'
  },
  {
    path: 'account-overview',
    loadComponent: () =>
      import('./pages/account-overview/account-overview.component').then(
        (m) => m.AccountOverviewComponent
      )
  }
];
