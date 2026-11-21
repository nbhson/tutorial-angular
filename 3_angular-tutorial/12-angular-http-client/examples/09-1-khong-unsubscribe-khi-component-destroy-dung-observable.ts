// Cach sai — khong unsubscribe
ngOnInit() {
  this.http.get('/api/users').subscribe(data => this.users.set(data));
}

// Cach dung: takeUntilDestroyed hoac async pipe
ngOnInit() {
  this.http.get<User[]>('/api/users')
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(data => this.users.set(data));
}
// hoac: @for (u of users$ | async; track u.id)
