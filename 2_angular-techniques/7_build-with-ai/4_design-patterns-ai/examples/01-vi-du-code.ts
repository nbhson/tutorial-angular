// ❌ Pattern cũ AI hay sinh
export class Users implements OnInit {
  users: User[] = [];
  ngOnInit() { this.http.get<User[]>('/api/users').subscribe(u => this.users = u); }
}

// ✅ Pattern chuẩn v22
export class Users {
  private http = inject(HttpClient);
  users = httpResource<User[]>(() => '/api/users');
  // template: @if (users.isLoading()) {...} @else { @for (u of users.value() ?? []; ...) }
}
