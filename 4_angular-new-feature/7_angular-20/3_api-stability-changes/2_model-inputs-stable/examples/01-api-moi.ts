import { Component, model } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <button (click)="decrement()">-</button>
    <span>{{ count() }}</span>
    <button (click)="increment()">+</button>
  `
})
export class CounterComponent {
  count = model<number>(0); // ≡ input "count" + output ẩn "countChange" + WritableSignal

  increment() { this.count.update(c => c + 1); }
  decrement() { this.count.update(c => c - 1); }
}

// Parent dùng:  <app-counter [(count)]="parentCount" />
// → mỗi cú click ở child đẩy số ngược lên parentCount (signal hoặc property đều được).
