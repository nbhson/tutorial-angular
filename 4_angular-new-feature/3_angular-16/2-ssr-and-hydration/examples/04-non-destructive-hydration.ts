// Bật hydration
bootstrapApplication(AppComponent, {
  providers: [
    provideClientHydration(),
    provideRouter(routes)
  ]
});
