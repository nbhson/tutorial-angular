// Signature đầy đủ — fn có thể sync hoặc async, nhận Injector context
provideAppInitializer(fn: () => void | Promise<void>): EnvironmentProvider;
provideEnvironmentInitializer(fn: () => void | Promise<void>): EnvironmentProvider;
providePlatformInitializer(fn: () => void | Promise<void>): Provider;
