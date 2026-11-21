// ✅ Service providedIn: 'root' → sống suốt app lifetime
@Injectable({ providedIn: 'root' })
export class SyncService {
  private http = inject(HttpClient);

  // Dùng BehaviorSubject để cache result
  private syncResult$ = new BehaviorSubject<SyncResult | null>(null);

  syncData(data: any[]): Observable<any> {
    return this.http.post('/api/sync', { data }).pipe(
      tap(result => this.syncResult$.next(result))  // ← Cache result
    );
  }

  getSyncResult(): Observable<SyncResult | null> {
    return this.syncResult$.asObservable();
  }
}

// Component ở TRANG KHÁC vẫn nhận được result:
@Component({ ... })
export class OtherPageComponent {
  private syncService = inject(SyncService);

  result$ = this.syncService.getSyncResult(); // ← Nhận cached result
}
