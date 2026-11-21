redirectTo: () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  return authService.userRole$.pipe(
    map(role => {
      const routeMap = {
        'admin': '/admin',
        'user': '/user',
        'guest': '/login'
      };
      return router.createUrlTree([routeMap[role] || '/login']);
    })
  );
}
