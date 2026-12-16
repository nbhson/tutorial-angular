// Standalone app - cấu hình route
export const routes: Routes = [
  {
    path: 'dashboard',
    providers: [
      { provide: API_URL, useValue: 'https://api.example.com' },
      { provide: TIMEOUT, useValue: 5000 },
      ApiService
    ],
    loadComponent: () =>
      import('./dashboard/dashboard.component')
        .then(m => m.DashboardComponent)
  }
];
