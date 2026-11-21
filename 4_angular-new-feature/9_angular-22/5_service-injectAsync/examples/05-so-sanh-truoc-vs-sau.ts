// Angular 21 và trước đó
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoggerService {
  constructor(
    private http: HttpClient,
    private config: AppConfig,
    private router: Router
  ) {}

  log(message: string) {
    this.http.post('/api/logs', { message, level: 'info' }).subscribe();
  }
}

// Angular 22 - @Service + inject(), hành vi tương tự
import { Service, inject } from '@angular/core';

@Service()
export class LoggerService {
  private http = inject(HttpClient);
  private config = inject(AppConfig);
  private router = inject(Router);

  log(message: string) {
    this.http.post('/api/logs', { message, level: 'info' }).subscribe();
  }
}
