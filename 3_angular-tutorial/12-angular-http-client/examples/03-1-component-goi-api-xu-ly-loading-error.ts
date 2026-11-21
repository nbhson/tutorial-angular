// user-list.component.ts
import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface User {
  id: number;
  name: string;
  email: string;
}

@Component({
  standalone: true,
  selector: 'app-user-list',
  template: `
    <h2>Danh sach nguoi dung</h2>

    @if (isLoading()) {
      <p>Dang tai...</p>
    } @else if (errorMessage()) {
      <p class="error">{{ errorMessage() }}</p>
    } @else {
      <ul>
        @for (user of users(); track user.id) {
          <li>{{ user.name }} - {{ user.email }}</li>
        }
      </ul>
    }
  `
})
export class UserListComponent {
  private http = inject(HttpClient);

  users = signal<User[]>([]);
  isLoading = signal(false);
  errorMessage = signal('');

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.http.get<User[]>('https://jsonplaceholder.typicode.com/users')
      .subscribe({
        next: (data) => {
          this.users.set(data);
          this.isLoading.set(false);
        },
        error: (err) => {
          this.errorMessage.set('Khong tai duoc danh sach. Thu lai sau.');
          this.isLoading.set(false);
          console.error(err);
        }
      });
  }
}
