export const appConfig: AppConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),  // ← Bắt buộc phải có
  ]
};
