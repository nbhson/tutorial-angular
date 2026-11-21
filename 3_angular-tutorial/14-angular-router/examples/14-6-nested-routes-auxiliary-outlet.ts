export const routes: Routes = [
  {
    path: 'product',
    component: ProductLayoutComponent,
    children: [
      { path: '', component: ProductListComponent },
      { path: ':id', component: ProductDetailComponent, outlet: 'popup' },
    ],
  },
];
