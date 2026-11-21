// HTTP state — dùng với HttpClient + provideServerRendering
// Angular tự chờ Promise/Observable trả về, rồi render với data có sẵn
this.http.get('/api/products').subscribe(); // SSR tự xử lý
