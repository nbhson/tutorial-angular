import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-text-input',
  template: `
    <label>{{ label() }}</label>
    <input
      [type]="type()"
      [placeholder]="placeholder()"
      [value]="value()"
      (input)="onInput($event)"
    />
  `
})
export class TextInputComponent {
  label = input<string>('');
  type = input<string>('text');
  placeholder = input<string>('');
  value = model<string>('');

  onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.value.set(target.value);
  }
}
