@Component({
  selector: 'app-dashboard',
  providers: [
    { provide: API_URL, useValue: 'https://api.example.com' },
    //  ↑ key (token object)          ↑ value (string thật)
    { provide: TIMEOUT, useValue: 5000 },
    //  ↑ key (token object)     ↑ value (number thật)
    ApiService
  ]
})
export class DashboardComponent {
  private api = inject(ApiService);
}
