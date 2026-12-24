import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-checkbox',
  template: `
    <label>
      <input
        type="checkbox"
        [checked]="checked()"
        (change)="onToggle($event)"
      />
      {{ label() }}
    </label>
  `
})
export class CheckboxComponent {
  label = input<string>('');
  checked = model<boolean>(false, { alias: 'isEnabled' });

  onToggle(event: Event) {
    const target = event.target as HTMLInputElement;
    this.checked.set(target.checked);
  }
}
