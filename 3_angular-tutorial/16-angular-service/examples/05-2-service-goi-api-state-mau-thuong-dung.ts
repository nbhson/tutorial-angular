// user-store.service.ts
import { Injectable, inject, computed, resource, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable({ providedIn: 'root' })
export class UserStore {
  private http = inject(HttpClient);

  // State
  private _users = signal<User[]>([]);
  private _filter = signal('');

  // Derived
  users = this._users.asReadonly();
  filter = this._filter.asReadonly();
  filteredUsers = computed(() => {
    const q = this._filter().toLowerCase();
    if (!q) return this._users();
    return this._users().filter(u => u.name.toLowerCase().includes(q));
  });

  // Actions
  setFilter(q: string) { this._filter.set(q); }

  loadUsers() {
    this.http.get<User[]>('https://jsonplaceholder.typicode.com/users')
      .subscribe(users => this._users.set(users));
  }

  removeUser(id: number) {
    this._users.update(users => users.filter(u => u.id !== id));
  }
}
