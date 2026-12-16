// counter.service.ts
@Injectable({ providedIn: 'root' })
export class CounterService {
  // Private writable signal
  private countSignal = signal(0);

  // Public read-only signal
  readonly count = this.countSignal.asReadonly();

  increment() {
    this.countSignal.update(v => v + 1);
  }

  decrement() {
    this.countSignal.update(v => v - 1);
  }

  reset() {
    this.countSignal.set(0);
  }
}
