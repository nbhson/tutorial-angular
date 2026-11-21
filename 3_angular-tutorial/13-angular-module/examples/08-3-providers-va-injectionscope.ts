// admin.routes.ts — provider chi ton tai trong lazy subtree
export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    providers: [AdminCacheService], // envInjector rieng cho subtree nay
    children: [
      { path: '', component: AdminDashboard },
    ],
  },
];
