// Functional guard - gọn hơn nhiều
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true;
  }
  // Redirect đúng chuẩn: return UrlTree
  return router.parseUrl(`/login?returnUrl=${state.url}`);
};

// Route config
const routes: Routes = [
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [authGuard]
  }
];
