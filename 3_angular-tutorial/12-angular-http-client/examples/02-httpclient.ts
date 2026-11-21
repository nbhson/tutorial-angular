// Trong component/service
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';

class UserService {
  private http = inject(HttpClient);
  private apiUrl = '/api/users';

  // GET, POST, PUT, DELETE
  getUsers() {
    return this.http.get<User[]>(this.apiUrl);
  }

  createUser(user: Partial<User>) {
    return this.http.post<User>(this.apiUrl, user);
  }

  deleteUser(id: number) {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
