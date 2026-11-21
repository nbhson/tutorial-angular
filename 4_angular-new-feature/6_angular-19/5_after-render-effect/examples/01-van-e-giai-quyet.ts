// ❌ afterRender() — chạy MỖI LẦN render, dù signal không thay đổi
afterRender(() => {
  console.log('rendered!'); // Log cả khi counter không đổi
});
