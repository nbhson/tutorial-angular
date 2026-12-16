provideAppInitializer(async () => {
  const config = await fetch('/api/config');
  AppConfig.set(await config.json());
})
