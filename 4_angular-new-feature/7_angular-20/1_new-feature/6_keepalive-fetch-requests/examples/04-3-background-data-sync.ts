@Injectable({ providedIn: 'root' })
export class SyncService {
  private http = inject(HttpClient);

  syncData(data: any[]): Observable<any> {
    // Sync nhỏ — giữ qua navigation nhờ keepalive per-request
    return this.http.post('/api/sync', { data }, { keepalive: true });
  }
}

@Component({
  selector: 'app-data-editor',
  template: `
    <button (click)="saveAndSync()">Save & Sync</button>
    <a routerLink="/other-page">Go to other page</a>
    <!-- User có thể navigate mà sync vẫn tiếp tục -->
  `
})
export class DataEditorComponent {
  private syncService = inject(SyncService);

  saveAndSync() {
    this.syncService.syncData(this.data).subscribe({
      next: () => console.log('Sync completed'),
      error: (err) => console.error('Sync failed:', err)
    });
    // User có thể navigate sang trang khác
    // Sync request vẫn chạy ngầm
  }
}
