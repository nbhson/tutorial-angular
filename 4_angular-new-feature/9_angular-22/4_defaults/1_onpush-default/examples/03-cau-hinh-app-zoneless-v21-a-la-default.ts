// app.config.ts — zoneless đã là default từ v21, app mới không cần thêm provider.
// Chỉ khi còn ở v20 mới cần gọi provideZonelessChangeDetection() explicitly.
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
  ]
};
