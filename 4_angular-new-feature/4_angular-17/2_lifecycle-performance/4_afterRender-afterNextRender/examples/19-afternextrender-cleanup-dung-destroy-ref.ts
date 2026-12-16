// afterNextRender — cleanup ĐÚNG cách: dispose resource bằng DestroyRef.onDestroy, hủy đăng ký bằng ref.destroy() — README mục "afterNextRender — Chạy 1 lần sau render tiếp theo"
// (class wrapper + selector thêm để file đứng một mình; interval thực tế đến từ 'rxjs' — dòng import thêm. Khác với examples/13 vốn dùng cleanup() như function — sai API)

import { Component, DestroyRef, afterNextRender, inject } from '@angular/core';
import { interval } from 'rxjs';

@Component({
  selector: 'app-cleanup-correct', // thêm để file đứng một mình
  template: `<div>Example</div>` // thêm để file đứng một mình
})
export class AfterNextRenderCleanupCorrectComponent {
  constructor() {
    const destroyRef = inject(DestroyRef);

    const ref = afterNextRender(() => {
      const sub = interval(1000).subscribe(() => console.log('Tick'));
      destroyRef.onDestroy(() => sub.unsubscribe()); // ✅ dọn resource khi component chết
    });

    // Nếu muốn HỦY ĐĂNG KÝ trước khi render tiếp theo kịp diễn ra:
    ref.destroy();
  }
}
