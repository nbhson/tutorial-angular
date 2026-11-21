// http-resource.component.ts
import { Component, inject, httpResource } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  standalone: true,
  template: `
    @if (users.isLoading()) { <p>Dang tai...</p> }
    @else {
      <ul>
        @for (user of users.value() ?? []; track user.id) {
          <li>{{ user.name }}</li>
        }
      </ul>
    }
  `
})
export class HttpResourceComponent {
  private http = inject(HttpClient);

  // httpResource tu wrap HttpClient.get + resource
  users = httpResource<User[]>(() => ({
    url: 'https://jsonplaceholder.typicode.com/users',
  }));
}
