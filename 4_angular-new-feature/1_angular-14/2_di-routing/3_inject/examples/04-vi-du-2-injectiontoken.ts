const API_URL = new InjectionToken<string>('apiUrl');

@Component({
  selector: 'app-api',
  providers: [
    { provide: API_URL, useValue: 'https://api.example.com' }
  ]
})
export class ApiComponent {
  private apiUrl = inject(API_URL);

  fetchData() {
    return fetch(this.apiUrl + '/data');
  }
}
