// app.config.ts
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

export const appConfig: AppConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),  // ← Bắt buộc
    provideAnimations(),
  ]
};
