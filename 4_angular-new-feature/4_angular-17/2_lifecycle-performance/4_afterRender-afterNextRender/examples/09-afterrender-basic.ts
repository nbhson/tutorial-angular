// afterRender — cách dùng cơ bản
// Sau mỗi lần Angular render xong, callback được gọi

import { Component, afterRender } from '@angular/core';

@Component({
  selector: 'app-example',
  template: `
    <div #container class="scroll-container">
      <div *ngFor="let item of items">{{ item }}</div>
    </div>
  `
})
export class AfterRenderBasicComponent {
  items = ['A', 'B', 'C'];

  ngAfterViewInit() {
    // Đăng ký callback — nó sẽ chạy sau MỖI lần render
    afterRender(() => {
      // DOM đã được Angular cập nhật xong
      // Giờ bạn có thể thao tác trực tiếp
      const container = document.querySelector('.scroll-container');
      container?.scrollTo({ left: 100, behavior: 'smooth' });
    });
  }
}
