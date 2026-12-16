// afterNextRender — Setup ResizeObserver và cleanup ĐÚNG cách qua DestroyRef.onDestroy (bản sửa cho demo examples/15) — README mục "afterNextRender — Chạy 1 lần sau render tiếp theo"
// (class wrapper + selector + field thêm để file đứng một mình — logic giữ nguyên từ README; examples/15 thiếu hẳn bước disconnect và dùng ViewChild cũ)

import { Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';

@Component({
  selector: 'app-resizable-safe', // thêm để file đứng một mình
  template: `<div #resizable class="box"></div>`
})
export class ResizableObserverSafeComponent {
  private box = viewChild.required<ElementRef<HTMLDivElement>>('resizable');
  private destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      // Setup observer — chỉ cần chạy 1 lần
      const observer = new ResizeObserver((entries) => {
        for (const entry of entries) {
          console.log('Kích thước:', entry.contentRect);
        }
      });

      observer.observe(this.box().nativeElement);

      // Cleanup ĐÚNG cách: DestroyRef.onDestroy nhận callback
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
