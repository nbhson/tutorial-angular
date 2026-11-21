// 1. DevTools: inspect signal values + dependency graph trong Components tab.
// 2. Cấu hình check-no-changes (thay vì debug property):
import { provideCheckNoChangesConfig } from '@angular/core';

bootstrapApplication(App, {
  providers: [
    // #60906 — cấu hình mức check (ví dụ giữ behavior cũ khi migrate zoneless)
    // xem docs provideCheckNoChangesConfig
  ]
});
