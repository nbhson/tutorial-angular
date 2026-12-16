// { provide: token_key, useValue: actual_value }
//         ↑                        ↑
//    InjectionToken object    giá trị thực sự
//    (chính là API_URL)       ('https://api.example.com')

providers: [
  { provide: API_URL, useValue: 'https://api.example.com' }
]
