@Component({
  selector: 'app-dashboard',
  providers: [
    // Giá trị thực cho token
    { provide: API_URL, useValue: 'https://api.example.com' },
    { provide: TIMEOUT, useValue: 5000 },
    ApiService  // Register service tại component level
  ]
})
export class DashboardComponent {
  // DashboardComponent và các child component
  // có thể inject ApiService với giá trị đã config
  private api = inject(ApiService);
}
