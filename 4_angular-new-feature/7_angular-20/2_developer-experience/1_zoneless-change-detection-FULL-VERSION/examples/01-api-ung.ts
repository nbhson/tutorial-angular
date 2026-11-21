import { provideZonelessChangeDetection } from '@angular/core';
import { provideBrowserGlobalErrorListeners } from '@angular/core';

bootstrapApplication(App, {
  providers: [
    provideZonelessChangeDetection(),      // v20 Developer Preview
    provideBrowserGlobalErrorListeners(),  // #60704 — xử lý global errors khi không có Zone
  ]
});
