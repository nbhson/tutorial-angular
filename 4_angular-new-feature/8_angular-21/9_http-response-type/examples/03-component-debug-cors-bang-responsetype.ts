@Component({
  selector: 'app-users',
  template: `
    <h2>Users</h2>
    @if (loading()) {
      <p>Đang tải...</p>
    } @else {
      <ul>
        @for (user of users(); track user.id) {
          <li>{{ user.name }} - {{ user.email }}</li>
        }
      </ul>
    }
    @if (error()) {
      <p class="error">{{ error() }}</p>
    }
  `
})
export class UsersComponent {
  private readonly _http = inject(HttpClient);

  users = signal<User[]>([]);
  loading = signal(false);
  error = signal('');

  ngOnInit() {
    this.loading.set(true);

    this._http.get<User[]>('/api/users', { observe: 'response' }).subscribe({
      next: (res: HttpResponse<User[]>) => {
        this.users.set(res.body ?? []);
        console.log(res.responseType); // 'basic' | 'cors' — response hợp lệ
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        if (err.responseType === 'opaque' || err.responseType === 'opaqueredirect') {
          this.error.set('Bị chặn bởi CORS (opaque response) — kiểm tra Access-Control-Allow-Origin ở server.');
        } else {
          this.error.set(err.message);
        }
        this.loading.set(false);
      }
    });
  }
}
