// app.config.ts — zoneless: dùng provideZoneChangeDetection()
// (ng update tự thêm khi migrate; project mới đã có sẵn)
import { provideZoneChangeDetection } from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection(),
    provideRouter(routes),
  ]
};
