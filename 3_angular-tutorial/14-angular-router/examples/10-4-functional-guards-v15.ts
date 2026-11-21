// ap dung guard
export const routes: Routes = [
  {
    path: 'admin',
    canActivate: [authGuard],
    canDeactivate: [unsavedChangesGuard],
    loadChildren: () => import('./admin/admin.routes').then(m => m.ADMIN_ROUTES),
  },
];
