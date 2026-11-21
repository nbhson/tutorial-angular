{
  path: 'dashboard',
  redirectTo: () => {
    const router = inject(Router);
    const authService = inject(AuthService);
    return authService.isAuthenticated$.pipe(
      map(isAuth => router.createUrlTree([isAuth ? '/user' : '/login']))
    );
  },
}
