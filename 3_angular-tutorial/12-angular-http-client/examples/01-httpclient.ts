// app.config.ts
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(
      withFetch(),          // Dung fetch backend (v21+ default)
      withInterceptors([]), // Interceptors
    )
  ]
};
