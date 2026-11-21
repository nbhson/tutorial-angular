// app.config.ts
import { provideRouter, withViewTransitions } from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withViewTransitions({
      onViewTransitionCreated: ({ transition, from, to }) => {
        console.log('Transition:', from, '->', to, transition);
        // Chạy trong injection context; có thể dùng skipTransition() hoặc document.startViewTransition tùy browser
      },
    })),
  ]
};
