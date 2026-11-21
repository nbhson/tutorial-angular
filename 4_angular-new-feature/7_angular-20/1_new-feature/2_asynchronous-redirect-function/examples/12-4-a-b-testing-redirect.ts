redirectTo: () => {
  const abTestService = inject(ABTestService);
  const router = inject(Router);
  return abTestService.getVariant('homepage').pipe(
    map(variant => router.createUrlTree([`/${variant}`]))
  );
}
