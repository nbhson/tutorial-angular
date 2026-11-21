// app.config.ts — chỉ cần withFetch()
export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient(withFetch())]
};

// Per-request:
this.http.get('/api/upload', { keepalive: true });
this.http.post('/api/sync', body, { keepalive: true });
