// provideHttpClient tree-shakable (v15: chưa có withFetch/withXhr)
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([loggingInterceptor])
      // withFetch() // ❌ KHÔNG có trong v15.0-15.2, đừng dùng
    )
  ]
});

// Standalone directive/pipe: standalone: true, dùng trực tiếp trong imports: [...]
// CLI: ng g component --standalone
// Test: providers: [provideHttpClientTesting()]
