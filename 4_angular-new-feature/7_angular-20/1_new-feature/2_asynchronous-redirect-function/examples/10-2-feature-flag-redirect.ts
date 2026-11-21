redirectTo: () => {
  const featureService = inject(FeatureService);
  const router = inject(Router);
  return featureService.isEnabled('new-ui').pipe(
    map(enabled => router.createUrlTree(
      enabled ? ['/new-dashboard'] : ['/old-dashboard']
    ))
  );
}
