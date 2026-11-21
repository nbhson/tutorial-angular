{
  path: 'some-path',
  redirectTo: () => {
    const router = inject(Router);
    const someService = inject(SomeService);

    return someService.getData().pipe(
      map(data => router.createUrlTree([`/${data.targetRoute}`]))
    );
  },
}
