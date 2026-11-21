@Injectable({
  providedIn: "root",
})
export class ConfigService {
  constructor(private http: HttpClient, private apiUrl: string) {}

  getConfig() {
    return this.http.get(this.apiUrl);
  }
}

@NgModule({
  providers: [
    {
      provide: ConfigService,
      useFactory: (http: HttpClient) => {
        const apiUrl = "http://localhost:3000/config"; // Cấu hình tại runtime
        return new ConfigService(http, apiUrl);
      },
      deps: [HttpClient],
    },
  ],
})
export class MyComponent {
  constructor(private configService: ConfigService) {}

  getConfig() {
    this.configService.getConfig().subscribe((config) => {
      console.log(config);
    });
  }
}
