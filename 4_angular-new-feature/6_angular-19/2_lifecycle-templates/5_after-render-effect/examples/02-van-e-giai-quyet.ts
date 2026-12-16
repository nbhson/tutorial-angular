// ✅ afterRenderEffect() — chỉ chạy KHI dependency thay đổi
afterRenderEffect(() => {
  console.log('counter:', this.counter()); // Chỉ log khi counter thay đổi
});
