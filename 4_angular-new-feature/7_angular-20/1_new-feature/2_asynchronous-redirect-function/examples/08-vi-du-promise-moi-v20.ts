{
  path: 'dashboard',
  redirectTo: async () => {
    const router = inject(Router); // OK: sync đầu function
    const allowed = await isAllowed(); // Promise
    return allowed ? router.createUrlTree(['/user']) : router.createUrlTree(['/login']);
  },
}
