// Resolver function
export const productTitleResolver: ResolveFn<string> = (route) => {
  const productService = inject(ProductService);
  const productId = route.params['id'];

  return productService.getProduct(productId).pipe(
    map(product => `${product.name} - My Shop`)
  );
};

// Route config
const routes: Routes = [
  {
    path: 'product/:id',
    component: ProductDetailComponent,
    title: productTitleResolver
  }
];
