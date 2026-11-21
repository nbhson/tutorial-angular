// withFetch() - request bị cancel
provideHttpClient(withFetch());

// User navigate → fetch request bị abort
// Phải dùng XMLHttpRequest hoặc manual approach để giữ request
