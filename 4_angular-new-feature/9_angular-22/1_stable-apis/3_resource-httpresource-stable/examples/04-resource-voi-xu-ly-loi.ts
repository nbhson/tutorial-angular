@Component({
  selector: 'app-data',
  template: `
    @if (data.isLoading()) {
      <p>Đang tải...</p>
    } @else if (data.error()) {
      <div class="error">
        <p>{{ data.error()?.message }}</p>
        <button (click)="data.reload()">Thử lại</button>
      </div>
    } @else {
      <pre>{{ data.value() | json }}</pre>
    }
  `
})
export class DataComponent {
  private http = inject(HttpClient);
  
  data = httpResource(() => '/api/data', {
    defaultValue: [],
    equal: (a, b) => JSON.stringify(a) === JSON.stringify(b)
  });
}
