import { Component, input, computed } from '@angular/core';

@Component({
  selector: 'app-user-card',
  template: `
    <div class="card">
      <h3>{{ name() }}</h3>
      <p>Age: {{ age() }}</p>
      <p>Adult: {{ isAdult() ? 'Yes' : 'No' }}</p>
    </div>
  `
})
export class UserCardComponent {
  name = input<string>('Unknown');
  age = input<number>(0);

  // Computed từ input
  isAdult = computed(() => this.age() >= 18);
}
