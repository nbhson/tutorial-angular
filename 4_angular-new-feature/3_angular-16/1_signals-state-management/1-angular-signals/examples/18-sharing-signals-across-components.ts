// counter.service.ts
@Injectable({ providedIn: 'root' })
export class CounterService {
  private counterSignal = signal(0);
  readonly counter = this.counterSignal.asReadonly();

  incrementCounter() {
    this.counterSignal.update(val => val + 1);
  }
}

// component.ts
export class AppComponent {
  private counterService = inject(CounterService);
  counter = this.counterService.counter;

  increment() {
    this.counterService.incrementCounter();
  }
}
