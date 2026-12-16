// app.config.ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withRouterConfig({
      defaultQueryParamsHandling: 'preserve' // hoặc 'merge' hoặc 'replace'
    }))
  ]
};
