// afterNextRender — cách dùng cơ bản
// Chạy đúng 1 lần sau render đầu tiên

import { Component, ElementRef, ViewChild, afterNextRender } from '@angular/core';

@Component({
  selector: 'app-example',
  template: `<div #chartContainer></div>`
})
export class AfterNextRenderBasicComponent {
  @ViewChild('chartContainer') chartContainer!: ElementRef;

  ngAfterViewInit() {
    // Chạy ĐÚNG 1 LẦN sau render đầu tiên
    afterNextRender(() => {
      // DOM đã sẵn sàng — init thư viện bên thứ 3
      const container = this.chartContainer.nativeElement;
      new Chart(container, { /* config */ });
    });
  }
}
