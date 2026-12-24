import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-slider',
  template: `
    <input
      type="range"
      [min]="min()"
      [max]="max()"
      [value]="value()"
      (input)="onInput($event)"
    />
    <span>{{ value() }}</span>
  `
})
export class SliderComponent {
  value = model<number>(50);
  min = input<number>(0);
  max = input<number>(100);

  onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.value.set(Number(target.value));
  }
}
