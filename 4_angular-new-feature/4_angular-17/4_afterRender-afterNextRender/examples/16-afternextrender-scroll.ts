// afterNextRender — Scroll đến element sau render (ví dụ thực tế)
// DOM đã có item cuối cùng → scroll đến đó

import { Component, afterNextRender } from '@angular/core';

@Component({
  selector: 'app-scroll',
  template: `
    <div *ngFor="let item of items; let i = index"
         [id]="'item-' + i">
      {{ item }}
    </div>
    <button (click)="scrollToLast()">Cuộn xuống cuối</button>
  `
})
export class ScrollComponent {
  items = ['A', 'B', 'C', 'D', 'E'];

  scrollToLast() {
    afterNextRender(() => {
      // DOM đã có item cuối cùng → scroll đến đó
      const lastItem = document.getElementById('item-4');
      lastItem?.scrollIntoView({ behavior: 'smooth' });
    });
  }
}
