// ❌ gọi filter mỗi lần CD chạy
get filtered() { return this.items().filter((i) => i.active); }

// ✅ chỉ tính lại khi items đổi
filtered = computed(() => this.items().filter((i) => i.active));
