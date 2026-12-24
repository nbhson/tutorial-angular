// VÌ SAO PHẢI LÀ model() MÀ KHÔNG PHẢI input()?
// input() trả về InputSignal — CHỈ ĐỌC. Nó không có set/update, nên "con đổi value"
// là việc KHÔNG THỂ VIẾT, chứ không phải "viết rồi parent có theo hay không".

import { Component, input, model, output } from '@angular/core';

// ── 1) SAI: cố ghi vào input() ───────────────────────────────────────────────
@Component({
  selector: 'app-broken',
  template: `<input [value]="value()" (input)="onInput($event)" />`,
})
export class BrokenComponent {
  value = input(0); // InputSignal<number>

  onInput(event: Event) {
    const v = (event.target as HTMLInputElement).valueAsNumber;
    // @ts-expect-error  TS2339: Property 'set' does not exist on type 'InputSignal<number>'
    this.value.set(v); // runtime: "this.value.set is not a function"
    // this.value.update(...) cũng không tồn tại.
  }
}

// ── 2) ĐÚNG kiểu cũ: input() read-only + output() tự khai báo, tự emit ───────
@Component({
  selector: 'app-manual',
  template: `<input [value]="value()" (input)="onInput($event)" />`,
})
export class ManualComponent {
  value = input(0); // vẫn chỉ đọc
  valueChange = output<number>(); // PHẢI tự tạo, và PHẢI nhớ emit

  onInput(event: Event) {
    this.valueChange.emit((event.target as HTMLInputElement).valueAsNumber);
    // Quên dòng này = parent không bao giờ biết. Đó là "boilerplate" mà model() cắt đi.
  }
}
// Parent: <app-manual [value]="volume()" (valueChange)="volume.set($event)" />

// ── 3) ĐÚNG kiểu gọn: model() gộp cả hai ────────────────────────────────────
@Component({
  selector: 'app-model',
  template: `<input [value]="value()" (input)="onInput($event)" />`,
})
export class ModelComponent {
  value = model(0); // input "value" + output ẩn "valueChange" + writable signal

  onInput(event: Event) {
    this.value.set((event.target as HTMLInputElement).valueAsNumber);
    // Không emit nào phải viết: Angular bắn valueChange giúp mình.
  }
}
// Parent: <app-model [(value)]="volume" />

/*
  Bảng chọn API:
  | Nhu cầu                                   | Dùng              |
  |-------------------------------------------|-------------------|
  | Parent đưa xuống, con chỉ đọc              | input()           |
  | Con đổi, parent phải biết                  | model()           |
  | Con chỉ "báo" sự kiện, không giữ giá trị   | output()          |
  | Con đổi, parent KHÔNG cần biết (local)     | signal() thường   |
*/
