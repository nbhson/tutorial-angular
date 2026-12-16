// Trong đa số trường hợp dùng preserve để giữ nguyên context
provideRouter(routes, withRouterConfig({
  defaultQueryParamsHandling: 'preserve'
}))
