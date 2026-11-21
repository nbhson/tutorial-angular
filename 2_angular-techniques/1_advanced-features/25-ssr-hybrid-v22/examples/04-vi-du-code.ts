// app.config.ts — hydration + transfer cache
import { provideClientHydration, withHttpTransferCacheOptions } from '@angular/platform-browser';
bootstrapApplication(App, {
  providers: [provideClientHydration(
    withHttpTransferCacheOptions({ includeHeaders: ['ETag'] })
  )],
});
