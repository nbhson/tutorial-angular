// app.routes.ts — host
import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';

export const APP_ROUTES: Routes = [
  {
    path: 'flights',
    loadChildren: () =>
      loadRemoteModule('mfe1', './Routes').then((m) => m.FLIGHTS_ROUTES),
  },
  { path: '', redirectTo: 'flights', pathMatch: 'full' },
];
