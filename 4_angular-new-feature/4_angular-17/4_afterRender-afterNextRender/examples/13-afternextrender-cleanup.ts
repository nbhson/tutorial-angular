// afterNextRender — Cleanup function (2 trường hợp)
// Trường hợp 1: Component render xong → callback chạy ✅
// Trường hợp 2: Component bị destroy trước khi render → callback không chạy, nhưng có thể leak

import { Component, afterNextRender, interval } from '@angular/core';

@Component({
  selector: 'app-example',
  template: `<div>Example</div>`
})
export class AfterNextRenderCleanupComponent {
  ngAfterViewInit() {
    const cleanup = afterNextRender(() => {
      // Nếu callback này chạy → interval chạy mãi → leak!
      interval(1000).subscribe(() => {
        console.log('Tick');
      });
    });

    // Nếu component bị destroy trước khi render xong:
    // → callback không chạy
    // → interval không được subscribe
    // → Nhưng nếu callback ĐÃ chạy rồi thì interval vẫn chạy → leak!

    // Cleanup function giúp đảm bảo:
    cleanup(); // Hủy đăng ký callback
  }
}
