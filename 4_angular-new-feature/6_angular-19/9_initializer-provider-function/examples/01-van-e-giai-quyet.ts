// ❌ Cách cũ — verbose, dùng DI tokens
providers: [
  {
    provide: APP_INITIALIZER,
    useFactory: () => () => {
      console.log('app initialized');
    },
    multi: true
  }
]
