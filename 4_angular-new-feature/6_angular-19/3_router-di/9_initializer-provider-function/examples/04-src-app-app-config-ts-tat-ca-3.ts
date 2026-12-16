import {
  ApplicationConfig,
  provideAppInitializer,
  provideEnvironmentInitializer,
  providePlatformInitializer,
  provideZoneChangeDetection
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),

    // Environment initializer — chạy khi environment được init
    provideEnvironmentInitializer(() => {
      console.log('Environment initializer running...');
    }),

    // App initializer — chạy khi app start
    provideAppInitializer(() => {
      console.log('App initializer running...');
    }),

    // Platform initializer — chạy khi platform boot
    providePlatformInitializer(() => {
      console.log('Platform initializer running...');
    }),
  ]
};
