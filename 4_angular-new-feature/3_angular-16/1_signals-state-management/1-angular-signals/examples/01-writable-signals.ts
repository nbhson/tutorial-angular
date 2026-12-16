@Component({
  selector: 'app-counter',
  template: `
    <h1>Counter: {{counter()}}</h1>
    <button (click)="increment()">Increment</button>
  `
})
export class CounterComponent {
  counter = signal(0);

  increment() {
    // set() - đặt giá trị mới trực tiếp
    this.counter.set(this.counter() + 1);

    // update() - tính từ giá trị cũ
    this.counter.update(prev => prev + 1);
  }
}
