import { Component, signal, linkedSignal } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <h2>Bộ đếm: {{ counter() }}</h2>
    <button (click)="reset()">Đặt lại</button>
    <button (click)="setToTen()">Đặt thành 10</button>
  `
})
export class CounterComponent {
  source = signal(0);

  counter = linkedSignal(() => this.source());

  reset() {
    this.source.set(0); // Thay đổi source, counter tự cập nhật
  }

  setToTen() {
    this.counter.set(10); // Đã làm được từ trước v22 — KHÔNG phải mới
    this.counter.update(v => v + 1); // Cũng có sẵn từ trước
  }
}
