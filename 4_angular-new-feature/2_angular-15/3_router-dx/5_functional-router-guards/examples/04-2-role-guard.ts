export const roleGuard: CanActivateFn = (route) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const requiredRole = route.data['role'] as string;
  const userRole = authService.currentUser?.role;

  if (userRole === requiredRole) {
    return true;
  }

  return router.parseUrl('/unauthorized');
};

// Route config
const routes: Routes = [
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [roleGuard],
    data: { role: 'admin' }
  }
];
