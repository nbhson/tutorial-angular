// afterNextRender — Init Chart.js (ví dụ thực tế)
// Chỉ chạy 1 lần — Chart.js chỉ cần init 1 lần

import { Component, ElementRef, ViewChild, afterNextRender } from '@angular/core';

@Component({
  selector: 'app-chart',
  template: `<canvas #chartCanvas></canvas>`
})
export class ChartComponent {
  @ViewChild('chartCanvas') chartCanvas!: ElementRef;

  ngAfterViewInit() {
    afterNextRender(() => {
      // Chỉ chạy 1 lần — Chart.js chỉ cần init 1 lần
      const canvas = this.chartCanvas.nativeElement;
      new Chart(canvas, {
        type: 'bar',
        data: {
          labels: ['T1', 'T2', 'T3'],
          datasets: [{
            data: [10, 20, 30]
          }]
        }
      });
    });
  }
}
