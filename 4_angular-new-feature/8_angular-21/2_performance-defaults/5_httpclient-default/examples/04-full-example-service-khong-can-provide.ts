// data.service.ts — hoạt động bình thường
@Injectable({ providedIn: 'root' })
export class DataService {
  private readonly _http = inject(HttpClient);

  getUsers(): Observable<User[]> {
    return this._http.get<User[]>('/api/users');
  }

  createUser(user: User): Observable<User> {
    return this._http.post<User>('/api/users', user);
  }
}
