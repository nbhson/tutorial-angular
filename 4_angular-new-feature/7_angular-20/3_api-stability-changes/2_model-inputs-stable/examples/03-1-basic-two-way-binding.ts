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

// Parent dùng:  <app-slider [(value)]="volume" />   (volume = signal(50) hoặc number thường)
// Nếu parent chỉ bind [value]="volume()" thì dòng set() trên không bao giờ chạm tới parent.
// Demo so sánh 4 kiểu bind: 14-6-ba-cach-bind.ts + 15-6-ba-cach-bind.html.
