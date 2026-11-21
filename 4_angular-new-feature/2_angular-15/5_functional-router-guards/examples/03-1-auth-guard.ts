export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.isLoggedIn().pipe(
    map(isLoggedIn => {
      if (!isLoggedIn) {
        return router.parseUrl(`/login?returnUrl=${state.url}`);
      }
      return true;
    })
  );
};
