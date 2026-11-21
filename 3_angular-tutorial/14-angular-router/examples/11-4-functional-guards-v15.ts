// resolve: tai user truoc khi vao trang chi tiet
export const userResolver: ResolveFn<User> = (route) => {
  const api = inject(UserApiService);
  return api.getUser(route.paramMap.get('id')!);
};

// routes
{ path: 'users/:id', component: UserDetailComponent, resolve: { user: userResolver } }
