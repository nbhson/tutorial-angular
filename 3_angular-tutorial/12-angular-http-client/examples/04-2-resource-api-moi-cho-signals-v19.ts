users$: Observable<User[]> = this.http.get<User[]>('/api/users');
// template: @for (u of users$ | async; track u.id)
