import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appRoutes } from './app/app.routes';

// Không cần NgModule
// Lưu ý v15: provideHttpClient() gốc chỉ có withInterceptorsFromDi()/withLegacyInterceptors,
// withInterceptors(fn[]) hoàn thiện từ 15.1+. withFetch()/withXhr() KHÔNG có trong v15
// (fetch thành default từ ~v18). Đừng copy withFetch() vào project v15 thật.
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(appRoutes),
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
});
