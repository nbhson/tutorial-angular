// Client (Angular) — không cần code thêm, chỉ đảm bảo withCredentials khi cross-origin
this.http.post('/api/transfer', { amount: 100 }, { withCredentials: true });
