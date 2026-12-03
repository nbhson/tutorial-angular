// afterRender — Cleanup function
// afterRender trả về một function để hủy đăng ký

import { Component, afterRender } from '@angular/core';

@Component({
  selector: 'app-example',
  template: `<div>Example</div>`
})
export class AfterRenderCleanupComponent {
  ngAfterViewInit() {
    const cleanup = afterRender(() => {
      // callback
    });

    // Sau này muốn dừng không chạy nữa:
    cleanup();
  }
}
