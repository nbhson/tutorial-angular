@Injectable({ providedIn: 'root' })
export class UploadService {
  private http = inject(HttpClient);

  uploadFile(file: File): Observable<HttpEvent<UploadResponse>> {
    const formData = new FormData();
    formData.append('file', file);

    // ⚠️ Lưu ý spec: keepalive giới hạn ~64KB — upload lớn KHÔNG dùng keepalive.
    // Ví dụ đúng cho beacon/sync nhỏ:
    return this.http.post<UploadResponse>('/api/upload', formData, {
      reportProgress: true,
      observe: 'events'
    });
  }

  // Ví dụ đúng với keepalive per-request (request nhỏ):
  sendBeacon(data: unknown) {
    return this.http.post('/api/beacon', data, { keepalive: true });
    // Request TIẾP TỤC khi navigate (native fetch keepalive + withFetch)
  }
}

@Component({
  selector: 'app-upload',
  template: `
    <input type="file" (change)="onFileSelected($event)">
    <div *ngIf="uploadProgress">
      Progress: {{ uploadProgress }}%
    </div>
  `
})
export class UploadComponent {
  private uploadService = inject(UploadService);
  uploadProgress = 0;

  onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.uploadService.uploadFile(file).subscribe(event => {
        if (event.type === HttpEventType.UploadProgress) {
          this.uploadProgress = Math.round(
            (event.loaded / (event.total || 1)) * 100
          );
        }
      });
    }
  }
}
