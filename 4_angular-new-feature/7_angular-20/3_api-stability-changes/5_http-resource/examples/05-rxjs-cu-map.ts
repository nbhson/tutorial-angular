user$ = this.http.get<User>(`/api/users/${id}`).pipe(
  map(res => res.data),
);
