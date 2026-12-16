import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { appConfig } from './app.config';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(), // Cung cấp server-side rendering
  ]
};

// Kết hợp client config + server config
export const config = mergeApplicationConfig(appConfig, serverConfig);
