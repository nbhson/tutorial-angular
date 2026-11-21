// app.config.ts — không cần provideHttpClient
export const appConfig: AppConfig = {
  providers: [
    provideRouter(routes),
    // HttpClient đã được provide mặc định
  ]
};
