@Component({
  selector: 'app-counter',
  template: `
    <h2>Count: {{ count() }}</h2>
    <button (click)="increment()">+</button>
    <button (click)="decrement()">-</button>
    <button (click)="reset()">Reset</button>
  `
})
export class CounterComponent {
  private counterService = inject(CounterService);
  count = this.counterService.count;

  increment() { this.counterService.increment(); }
  decrement() { this.counterService.decrement(); }
  reset() { this.counterService.reset(); }
}
