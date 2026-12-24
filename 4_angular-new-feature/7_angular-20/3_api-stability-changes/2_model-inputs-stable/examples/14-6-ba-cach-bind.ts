// DEMO QUAN TRỌNG NHẤT — trả lời câu hỏi: "con đổi thì parent có đổi không?"
// Cùng MỘT child (SliderComponent), bốn cách bind của parent → bốn hành vi khác nhau.
// Xem template: 15-6-ba-cach-bind.html

import { Component, input, model, signal } from '@angular/core';

/**
 * Child: chỉ một dòng `model()`. Không @Output, không emit, không tự khai báo gì thêm.
 * `value = model(50)` tương đương việc khai báo cả 3 thứ:
 *   - input   tên "value"        (parent đẩy giá trị vào)
 *   - output  tên "valueChange"  (Angular TỰ SINH, bắn ra mỗi lần con ghi)
 *   - WritableSignal<number>     (con tự đọc/ghi được)
 */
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
    <b>{{ value() }}</b>
  `,
})
export class SliderComponent {
  value = model(50);
  min = input(0);
  max = input(100);

  onInput(event: Event) {
    // Đây là DUY NHẤT chỗ child ghi. Parent có theo hay không — parent quyết định.
    this.value.set((event.target as HTMLInputElement).valueAsNumber);
  }
}

@Component({
  selector: 'app-demo',
  imports: [SliderComponent],
  templateUrl: './15-6-ba-cach-bind.html',
})
export class BindingVariantsDemo {
  // 1) [(value)]  + signal  → con set(60) thì parent THÀNH 60
  protected readonly twoWay = signal(50);

  // 2) [value]    (một chiều) → con set(60) nhưng parent VẪN 50: event bắn ra mà không ai nghe
  protected readonly oneWay = signal(50);

  // 3) (valueChange) tự nối tay → parent đổi là do MÌNH chủ động set trong handler
  protected readonly manual = signal(50);

  // 4) [(value)] với property THƯỜNG (không signal) → vẫn sync, Angular sinh `plain = $event`
  protected plain = 50;

  /** Bấm để ép parent đẩy giá trị mới xuống — xem child nào bị ghi đè. */
  protected pushAllFromParent() {
    this.twoWay.set(80);
    this.oneWay.set(80);
    this.manual.set(80);
    this.plain = 80;
  }
}
