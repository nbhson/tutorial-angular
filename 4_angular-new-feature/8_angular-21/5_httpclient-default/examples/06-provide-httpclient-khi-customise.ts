// app.config.ts — v21 đã provide HttpClient mặc định ở root injector (#56212),
// nên `provideHttpClient()` chỉ cần khai lại khi bạn TÙY BIẾN hành vi HTTP.
// README mục "Khi nào vẫn cần `provideHttpClient()`?".
//
// Muốn chạy thật trong app Angular 21, thêm các import/định nghĩa:
//   import { provideHttpClient, withInterceptors } from '@angular/common/http';
//   import { provideRouter } from '@angular/router';
//   import { routes } from './app.routes';
//   import { authInterceptor, loggingInterceptor } from './api.interceptors';

export const appConfig: AppConfig = {
  providers: [
    provideHttpClient(
      withInterceptors([authInterceptor, loggingInterceptor]), // function interceptors
      // withFetch(),      // chọn FetchBackend (v21 chưa phải default; thành default ở v22)
      // withInterceptorsFromDi(), // cho interceptor class style
    ),
  ]
};
