const injector = Injector.create({ providers: [...] });

// Cleanup tất cả services
injector.destroy(); // ← API mới, đơn giản

// Tự động gọi ngOnDestroy cho tất cả services
// Không còn memory leak
