// ✅ Angular 19 — set mặc định một lần
provideRouter(routes, withRouterConfig({
  defaultQueryParamsHandling: 'preserve'
}));
// Tất cả routes đều dùng preserve mặc định
