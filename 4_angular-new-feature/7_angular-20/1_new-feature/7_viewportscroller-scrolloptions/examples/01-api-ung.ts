import { provideRouter, withInMemoryScrolling } from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled',
      })
    )
  ]
};

// Scroll thủ công với ScrollOptions (ScrollBehavior):
inject(ViewportScroller).scrollToPosition([0, 0], { behavior: 'smooth' });
inject(ViewportScroller).scrollToAnchor('pricing', { behavior: 'smooth' });
