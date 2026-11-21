// Không có cách destroy injector
// Phải manually gọi cleanup
const injector = Injector.create({ providers: [...] });

// Không có cleanup API
// Memory leak khi injector không còn sử dụng
// Phải đợi garbage collection (không đáng tin cậy)
