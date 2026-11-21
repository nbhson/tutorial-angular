// app.config.ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideReactiveForms(),
    // hoac provideForms() neu dung template-driven
  ]
};
