import { afterRender, afterNextRender, Component, ElementRef, viewChild } from '@angular/core';

@Component({
  selector: 'app-chart',
  template: `<div #chartContainer></div>`,
})
export class ChartComponent {
  // Note: viewChild.required có từ v17.2 preview / v18 stable
  chartContainer = viewChild<ElementRef>('chartContainer');

  constructor() {
    // Chạy MỘT LẦN sau render đầu tiên — lý tưởng cho library init
    afterNextRender(() => {
      const el = this.chartContainer()?.nativeElement;
      if (el) new Chart(el, { /* config */ });
    });

    // Chạy sau MỖI render cycle (v17 style: callback + options)
    const ref = afterRender(() => {
      // Ghi/đọc DOM ở đây
    }, { phase: 'write' });
    // ref.destroy() để cleanup khi không cần nữa
  }
}
