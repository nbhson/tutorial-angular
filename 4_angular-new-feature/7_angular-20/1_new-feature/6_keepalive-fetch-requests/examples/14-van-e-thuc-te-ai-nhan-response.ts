// Component A
saveAndSync() {
  this.syncService.syncData(data).subscribe({
    next: (res) => console.log('Sync done!', res),  // ← callback này SẼ KHÔNG được gọi
    error: (err) => console.error('Failed!')         // ← nếu navigate trước khi response về
  });
  // Navigate away → subscription cleaned up
  // Fetch request tiếp tục chạy (keepalive)
  // Server xử lý xong → response về → KHÔNG AI nhận
}
