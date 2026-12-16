// inject() hoạt động trong factory functions
export function createLogger() {
  const config = inject(AppConfig);
  return {
    log: (msg: string) => console.log(`[${config.level}] ${msg}`)
  };
}

// Usage trong component
@Component({ ... })
export class AppComponent {
  private logger = createLogger();
}
