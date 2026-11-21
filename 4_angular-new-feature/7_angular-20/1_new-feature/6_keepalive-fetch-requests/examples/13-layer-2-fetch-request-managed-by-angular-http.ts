// fetch('/api/upload', ...) chạy ngầm

// Component navigate →
// KHÔNG có keepalive → AbortController.abort() → Request bị cancel ❌
// CÓ keepalive     → Request TIẾP TỤC chạy ✅
