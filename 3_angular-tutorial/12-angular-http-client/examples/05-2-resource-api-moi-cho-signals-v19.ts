// user-list-resource.component.ts
import { Component, resource, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-user-list-resource',
  template: `
    <h2>Danh sach nguoi dung (resource)</h2>

    @switch (usersResource.status()) {
      @case ('loading') { <p>Dang tai...</p> }
      @case ('error') { <p>Loi: {{ usersResource.error() }}</p> }
      @default {
        <ul>
          @for (user of usersResource.value() ?? []; track user.id) {
            <li>{{ user.name }}</li>
          }
        </ul>
      }
    }
  `
})
export class UserListResourceComponent {
  private http = inject(HttpClient);

  usersResource = resource({
    loader: () => this.http.get<User[]>('https://jsonplaceholder.typicode.com/users'),
  });
  // usersResource.value() -> du lieu | .status() -> 'loading'|'resolved'|'error'
  // usersResource.error() -> loi | .reload() -> tai lai
}
