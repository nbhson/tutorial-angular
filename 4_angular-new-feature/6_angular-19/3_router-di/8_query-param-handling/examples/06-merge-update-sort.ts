// Từ /products?page=1&sort=asc
// Chỉ đổi sort, giữ page
this.router.navigate(['/products'], {
  queryParams: { sort: 'desc' },
  queryParamsHandling: 'merge'
});
// → /products?page=1&sort=desc
