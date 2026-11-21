import { Injectable, inject, InjectionToken } from '@angular/core';

// ── Tạo tokens ──
// Parameter string bên trong KHÔNG phải giá trị, chỉ là description
export const API_URL = new InjectionToken<string>('apiUrl');
export const TIMEOUT = new InjectionToken<number>('timeout');

// ── Service dùng inject() ──
@Injectable()
export class ApiService {
  private apiUrl = inject(API_URL);   // ← lookup: providers[API_URL] → 'https://api.example.com'
  private timeout = inject(TIMEOUT);  // ← lookup: providers[TIMEOUT] → 5000

  getData() {
    return fetch(this.apiUrl + '/data', {
      signal: AbortSignal.timeout(this.timeout)
    });
  }
}
