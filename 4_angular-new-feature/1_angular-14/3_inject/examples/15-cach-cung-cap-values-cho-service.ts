const LOGGER = new InjectionToken<Function[]>('logger');

@Injectable()
export class LoggingService {
  private loggers = inject(LOGGER);  // Logger[]

  log(msg: string) {
    this.loggers.forEach(fn => fn(msg));
  }
}

// Cung cấp nhiều logger
@Component({
  providers: [
    { provide: LOGGER, useValue: console.log, multi: true },
    { provide: LOGGER, useValue: (msg: string) => alert(msg), multi: true },
  ]
})
export class AppComponent {}
