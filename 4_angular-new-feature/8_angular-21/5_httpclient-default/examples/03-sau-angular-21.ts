// app.config.ts — HttpClient đã có sẵn
import { provideRouter } from '@angular/router';

export const appConfig: AppConfig = {
  providers: [
    provideRouter(routes),
    // provideHttpClient()  ← Không cần nữa!
    provideAnimations(),
  ]
};
