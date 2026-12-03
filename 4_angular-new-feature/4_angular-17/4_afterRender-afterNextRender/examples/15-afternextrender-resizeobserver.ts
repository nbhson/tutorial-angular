// afterNextRender — Setup ResizeObserver (ví dụ thực tế)
// Setup observer — chỉ cần chạy 1 lần

import { Component, ElementRef, ViewChild, afterNextRender } from '@angular/core';

@Component({
  selector: 'app-resizable',
  template: `<div #resizable class="box"></div>`
})
export class ResizableComponent {
  @ViewChild('resizable') resizable!: ElementRef;

  ngAfterViewInit() {
    afterNextRender(() => {
      const el = this.resizable.nativeElement;

      // Setup observer — chỉ cần chạy 1 lần
      const observer = new ResizeObserver(entries => {
        for (const entry of entries) {
          console.log('Kích thước:', entry.contentRect);
        }
      });

      observer.observe(el);

      // Cleanup khi component destroy
      // (sử dụng DestroyRef nếu cần)
    });
  }
}
