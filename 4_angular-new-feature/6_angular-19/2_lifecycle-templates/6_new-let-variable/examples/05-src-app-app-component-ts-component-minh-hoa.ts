import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { of } from 'rxjs';

@Component({
  selector: 'app-root',
  template: `
    <!-- Variable đơn giản — string literal -->
    @let userName = 'Jane Doe';
    <h1>Welcome, {{ userName }}</h1>

    <!-- Variable từ Observable + async pipe -->
    @let user = user$ | async;
    @if (user) {
      <h1>Hello, {{ user.name }}</h1>
      <ul>
        @for (snack of user.favoriteSnacks; track snack.id) {
          <li>{{ snack.name }}</li>
        }
      </ul>
    }
  `,
  imports: [AsyncPipe],
  standalone: true, // từ v19 standalone:true là default cho component/directive/pipe mới — ghi explicit vẫn hợp lệ nhưng không bắt buộc
})
export class AppComponent {
  user$ = of({
    name: 'John Doe',
    photo: 'https://example.com/photo.jpg',
    favoriteSnacks: [
      { id: 1, name: 'Chips' },
      { id: 2, name: 'Chocolate' },
      { id: 3, name: 'Cookies' },
    ],
  });
}
