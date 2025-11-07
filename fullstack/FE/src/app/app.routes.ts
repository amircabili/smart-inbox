import { Routes } from '@angular/router';

export const appRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/inbox/pages/inbox-page/inbox-page.component').then(
        (m) => m.InboxPageComponent
      ),
  },
];

