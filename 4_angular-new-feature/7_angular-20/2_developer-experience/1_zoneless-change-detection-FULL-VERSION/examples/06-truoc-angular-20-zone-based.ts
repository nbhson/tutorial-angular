// Cần Zone.js để detect changes
import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `<p>{{ count }}</p>`
})
export class CounterComponent {
  count = 0;

  increment() {
    // Zone.js detect thay đổi qua patched setTimeout
    this.count++;
    // Hoặc phải dùng NgZone.run()
    // Hoặc phải triggerChangeDetection thủ công
  }
}
