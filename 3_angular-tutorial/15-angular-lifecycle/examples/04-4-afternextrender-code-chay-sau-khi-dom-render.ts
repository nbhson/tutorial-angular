import { Component, afterNextRender, ElementRef, inject, viewChild } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-chart',
  template: `<canvas #canvas></canvas>`,
})
export class ChartComponent {
  canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    // afterNextRender: chi chay o browser, khong chay khi SSR
    // Thay the an toan cho document.getElementById trong ngOnInit
    afterNextRender(() => {
      const ctx = this.canvas().nativeElement.getContext('2d');
      ctx?.fillRect(0, 0, 100, 100);
    });
  }
}
