import { provideRouter, withComponentInputBinding } from '@angular/router';

// Tắt bind queryParams khi tự quản lý query riêng
provideRouter(routes, withComponentInputBinding({ queryParams: false }));

// Tránh set undefined cho inputs chưa từng có trong router data
provideRouter(routes,
  withComponentInputBinding({ unmatchedInputBehavior: 'undefinedIfStale' }),
);

// Kết hợp cả hai
provideRouter(routes,
  withComponentInputBinding({
    queryParams: false,
    unmatchedInputBehavior: 'undefinedIfStale',
  }),
);
