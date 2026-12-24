// "SAU model()" — cùng component, bỏ được @Output + bỏ được emit thủ công.
// model() stable từ v19.0, nên code này chạy y hệt trên v19, v20, v21, v22.

import { Component, effect, model } from '@angular/core';

@Component({
  selector: 'app-slider',
  template: `<input type="range" [value]="value()" (input)="onInput($event)" />`,
})
export class SliderComponent {
  value = model(0); // ≡ @Input value + @Output valueChange + WritableSignal<number>

  onInput(event: Event) {
    const val = (event.target as HTMLInputElement).valueAsNumber;
    this.value.set(val); // MỘT dòng: child update + Angular bắn valueChange
  }

  constructor() {
    // Free: model là signal thật nên đọc được trong computed()/effect()
    effect(() => console.log('Value:', this.value()));
  }
}

// Parent: <app-slider [(value)]="volume" />
//
// So với bản decorator ở file 09:
//   - Bớt được 1 property + 1 dòng emit.
//   - Không còn khả năng "quên emit": ghi signal là có event.
//   - Con không còn tự gán vào input nữa (gán `this.value = 5` vẫn sai type: phải dùng set/update).
// Lưu ý: effect() chỉ stable trong v20 — nếu chạy v19, dòng console.log này vẫn chạy
// nhưng API đang ở Developer Preview.
