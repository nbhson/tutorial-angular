@NgModule({
  providers: [
    { provide: API_URL, useValue: 'https://api.example.com' },
    { provide: TIMEOUT, useValue: 5000 },
    ApiService
  ]
})
export class AppModule { }
