@Injectable({ providedIn: 'root' })
export class ReportService {
  private http = inject(HttpClient);

  generateReport(params: ReportParams): Observable<Blob> {
    // ⚠️ Report lớn/chạy vài phút KHÔNG dùng keepalive (vượt giới hạn spec).
    return this.http.post('/api/reports/generate', params, {
      responseType: 'blob'
    });
  }
}

@Component({
  selector: 'app-report',
  template: `
    <button (click)="generateReport()">Generate Report</button>
    <a routerLink="/dashboard">Go to Dashboard</a>
    <!-- User có thể đi dashboard trong khi report đang generate -->
  `
})
export class ReportComponent {
  private reportService = inject(ReportService);

  generateReport() {
    this.reportService.generateReport(this.params).subscribe(blob => {
      // Download report
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'report.pdf';
      a.click();
    });
  }
}
