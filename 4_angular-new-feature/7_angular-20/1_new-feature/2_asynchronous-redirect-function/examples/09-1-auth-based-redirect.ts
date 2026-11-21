redirectTo: () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  return authService.currentUser$.pipe(
    map(user => router.createUrlTree(
      user ? ['/dashboard'] : ['/login']
    ))
  );
}
