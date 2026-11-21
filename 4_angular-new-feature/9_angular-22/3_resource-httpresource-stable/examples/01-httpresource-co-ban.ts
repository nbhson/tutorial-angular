import { Component, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';

interface User {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-user',
  template: `
    @if (user.isLoading()) {
      <p>Đang tải…</p>
    } @else if (user.hasValue()) {
      <h1>{{ user.value().name }}</h1>
      <p>{{ user.value().email }}</p>
    } @else if (user.error()) {
      <p>Lỗi khi tải user</p>
    }
  `
})
export class UserComponent {
  userId = signal(1);
  
  // Tự động re-fetch mỗi khi userId thay đổi
  user = httpResource<User>(() => `/api/users/${this.userId()}`);
}
