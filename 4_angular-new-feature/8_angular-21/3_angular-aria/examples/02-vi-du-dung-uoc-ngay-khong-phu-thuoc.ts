import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-demo',
  template: `
    <button aria-label="Đóng dialog" (click)="close()">×</button>

    <nav aria-label="Điều hướng chính">
      <a routerLink="/home">Trang chủ</a>
      <a routerLink="/about">Giới thiệu</a>
    </nav>

    <div role="alert" aria-live="polite">
      @if (notification()) { {{ notification() }} }
    </div>
  `,
})
export class DemoComponent {
  notification = signal('');
  close() { this.notification.set('Đã đóng'); }
}
