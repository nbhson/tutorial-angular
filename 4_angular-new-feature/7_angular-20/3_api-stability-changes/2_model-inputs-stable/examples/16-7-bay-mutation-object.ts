// BẪY DUY NHẤT KHIẾN BẠN TƯỞNG "input() cũng sync được parent"
// input() chặn GÁN reference mới, nhưng KHÔNG chặn SỬA nội dung bên trong object.

import { Component, input, model } from '@angular/core';

interface User {
  name: string;
  vip: boolean;
}

// ── SAI (im lặng): mutate object nhận từ input() ─────────────────────────────
@Component({
  selector: 'app-bad',
  template: `<button (click)="rename()">Đổi tên</button>`,
})
export class BadComponent {
  user = input.required<User>();

  rename() {
    this.user().name = 'Son'; // không lỗi TS, parent "thấy" luôn!
    // NHƯNG: không có change event nào được bắn →
    //   - computed()/effect() của parent KHÔNG chạy lại (reference không đổi)
    //   - OnPush / zoneless: view parent có thể không render
    //   - Devtools không ghi nhận, code review không phát hiện
    // Đây là shared mutation, KHÔNG phải two-way binding.
  }
}

// ── ĐÚNG: model() + tạo object mới ──────────────────────────────────────────
@Component({
  selector: 'app-good',
  template: `<button (click)="rename()">Đổi tên</button>`,
})
export class GoodComponent {
  user = model.required<User>(); // model.required: parent BẮT BUỘC bind, thiếu là lỗi biên dịch

  rename() {
    this.user.update((u) => ({ ...u, name: 'Son' })); // reference MỚI → emit userChange
  }
}
// Parent: <app-good [(user)]="currentUser" />   với currentUser = signal<User>({...})
//
// Note: signal/model so sánh giá trị theo reference (Object.is). Mutate tại chỗ nên
// reference không đổi → Angular coi như không có gì xảy ra. Vì vậy với model():
// LUÔN tạo object/array mới khi ghi.
