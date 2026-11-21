// app.config.ts — Client-side hydration (v17)
import { provideClientHydration } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideClientHydration() // Kích hoạt hydration (v17: chưa có withEventReplay)
  ]
};
