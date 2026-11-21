export const dataGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const dataService = inject(DataService);

  return dataService.fetchData().pipe(
    map(data => data ? true : router.createUrlTree(['/error']))
  );
};
