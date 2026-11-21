// app.config.server.ts — Server-side rendering
import { provideServerRendering } from '@angular/platform-server';
import { mergeApplicationConfig } from '@angular/core';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(), // Cung cấp SSR
  ]
};
export const config = mergeApplicationConfig(appConfig, serverConfig);
