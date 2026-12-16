// Từ /products?page=1&sort=asc
// Navigate sang chi tiết, giữ nguyên page & sort
this.router.navigate(['/product', id], {
  queryParamsHandling: 'preserve'
});
// → /product/123?page=1&sort=asc
