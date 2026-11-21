@Component({
  selector: 'app-debug',
  template: `
    <p>Count: {{ count() }}</p>
    <p>Double: {{ doubled() }}</p>
    <button (click)="increment()">+</button>
  `
})
export class DebugComponent {
  count = signal(0);
  doubled = computed(() => this.count() * 2);

  constructor() {
    effect(() => console.log('debug:', this.count(), this.doubled()));
  }

  increment() {
    this.count.update(c => c + 1);
  }
}
