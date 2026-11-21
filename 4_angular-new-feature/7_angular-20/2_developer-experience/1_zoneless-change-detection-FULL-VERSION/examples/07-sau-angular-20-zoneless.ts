// Không cần Zone.js
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `<p>{{ count() }}</p>`
})
export class CounterComponent {
  count = signal(0);

  increment() {
    // Signal tự báo cho Angular
    this.count.update(c => c + 1);
  }
}
