//.routes.ts
const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Trang chủ - MyApp'
  },
  {
    path: 'products',
    component: ProductListComponent,
    title: 'Sản phẩm - MyApp'
  },
  {
    path: 'product/:id',
    component: ProductDetailComponent,
    title: productTitleResolver  // Dynamic
  },
  {
    path: 'admin',
    component: AdminComponent,
    title: 'Quản trị',
    canActivate: [authGuard]
  },
  {
    path: '**',
    component: NotFoundComponent,
    title: '404 - Không tìm thấy'
  }
];

// main.ts
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    withComponentInputBinding()  // Thêm input binding
  ]
});
