// ❌ Trước Angular 19 — phải set cho mỗi navigation riêng
this.router.navigate(['/details'], {
  queryParams: { page: 2 },
  queryParamsHandling: 'merge' // Bắt buộc khai báo mỗi lần
});
