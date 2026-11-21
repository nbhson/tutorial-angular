// app.config.ts — mặc định của app mới v21+, v22 giữ nguyên
import { provideZonelessChangeDetection } from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [provideZonelessChangeDetection()],
};
