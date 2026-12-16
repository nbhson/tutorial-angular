// Hai request này trước v22 serialize trùng key `role=user,admin` — nay đã tách đúng
this.http.get('/api/resource', {
  params: new HttpParams().set('role', 'user,admin')
});

this.http.get('/api/resource', {
  params: new HttpParams().append('role', 'user').append('role', 'admin')
});

// Endpoint nhạy cảm: có thể tắt cache riêng lẻ
this.http.get('/api/resource', { transferCache: false });
