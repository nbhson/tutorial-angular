import { Component, input } from '@angular/core';

@Component({
  selector: 'app-user',
  template: `
    <p>{{ name() }}</p>
    <p>{{ age() }}</p>
  `
})
export class UserComponent {
  name = input<string>();         // Optional
  age = input.required<number>(); // Required
}
