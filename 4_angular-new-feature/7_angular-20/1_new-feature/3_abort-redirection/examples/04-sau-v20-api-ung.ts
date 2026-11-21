// Hủy navigation đang chạy (v20.0):
const navigation = this.router.getCurrentNavigation();
navigation?.abort(); // KHÔNG có .aborted

// Từ 20.2+:
this.router.currentNavigation()?.abort();
