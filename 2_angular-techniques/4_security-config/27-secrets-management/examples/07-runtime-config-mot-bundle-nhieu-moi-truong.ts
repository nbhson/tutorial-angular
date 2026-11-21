// runtime-config.ts
import { HttpClient } from '@angular/common/http';
import { inject, provideAppInitializer } from '@angular/core';

export const RUNTIME_CONFIG_URL = '/assets/config.json';

export function provideRuntimeConfig() {
  return provideAppInitializer(async () => {
    const http = inject(HttpClient);
    const config = await firstValueFrom(http.get(RUNTIME_CONFIG_URL));
    (window as any).__APP_CONFIG__ = config;   // hoặc đưa vào InjectionToken
  });
}
