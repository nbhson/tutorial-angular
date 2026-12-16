// afterEveryRender — leak do tạo resource trong callback mỗi render, và cách dispose đúng bằng DestroyRef — README mục "afterRender → afterEveryRender — Chạy sau MỖI lần render"
// (class wrapper + selector thêm để file đứng một mình; interval thực tế đến từ 'rxjs' chứ không phải @angular/core — dòng import thêm)

import { Component, DestroyRef, afterEveryRender, inject } from '@angular/core';
import { interval } from 'rxjs';

@Component({
  selector: 'app-leak-warning', // thêm để file đứng một mình
  template: `<div>Example</div>` // thêm để file đứng một mình
})
export class AfterEveryRenderLeakWarningComponent {
  constructor() {
    // ⚠️ afterEveryRender chạy MỖI render → mỗi lần tạo một interval mới,
    // interval cũ vẫn sống → leak chồng chất.
    afterEveryRender(() => {
      interval(1000).subscribe(() => console.log('Tick'));
    });
  }
}

@Component({
  selector: 'app-leak-safe', // thêm để file đứng một mình
  template: `<div>Example</div>` // thêm để file đứng một mình
})
export class AfterEveryRenderDisposeCorrectComponent {
  constructor() {
    // ✅ ĐÚNG — đăng ký dispose cho resource ngay trong callback
    const destroyRef = inject(DestroyRef);
    afterEveryRender(() => {
      const sub = interval(1000).subscribe(() => console.log('Tick'));
      destroyRef.onDestroy(() => sub.unsubscribe());
    });
  }
}
