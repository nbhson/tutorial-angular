// 1. Định nghĩa Port (Interface) - Đây là contract của business logic
export interface UserRepository {
  findById(id: string): Observable<User>;
  save(user: User): Observable<void>;
  delete(id: string): Observable<void>;
}

// 2. Triển khai Adapter - Đây là implementation cụ thể
@Injectable()
export class HttpUserRepository implements UserRepository {
  constructor(private http: HttpClient) {}

  findById(id: string): Observable<User> {
    return this.http.get<User>(`/api/users/${id}`);
  }

  save(user: User): Observable<void> {
    return this.http.post<void>('/api/users', user);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`/api/users/${id}`);
  }
}

// 3. Sử dụng trong Component
@Component({
  providers: [
    {
      provide: UserRepository,
      useClass: HttpUserRepository
    }
  ]
})
export class UserComponent {
  constructor(private userRepo: UserRepository) {}

  loadUser(id: string) {
    this.userRepo.findById(id).subscribe(user => {
      // Xử lý logic nghiệp vụ
    });
  }
}
