// Không có cách hủy navigation
// Phải dùng workaround phức tạp
{
  path: 'some-route',
  canDeactivate: [
    () => {
      // Phải tạo flag manually
      if (isNavigating) {
        return false;  // Chặn navigation mới
      }
      return true;
    }
  ]
}
