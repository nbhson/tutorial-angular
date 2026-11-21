// Routes với title, guard, và lazy loading
export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Trang chủ',
    canActivate: [authGuard]
  },
  {
    path: 'products',
    children: [
      {
        path: '',
        loadComponent: () => import('./product-list/product-list.component')
          .then(m => m.ProductListComponent)
      },
      {
        path: ':id',
        loadComponent: () => import('./product-detail/product-detail.component')
          .then(m => m.ProductDetailComponent)
      }
    ]
  }
];
