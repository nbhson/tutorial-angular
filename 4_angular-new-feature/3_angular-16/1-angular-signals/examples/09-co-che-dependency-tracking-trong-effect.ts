// ❌ Angular phát hiện đọc + ghi cùng signal → BỎ QUA (skip write) để tránh loop
effect(() => {
  const count = this.count();          // READ → track count
  this.count.set(count + 1);           // WRITE count → Angular SKIP write
});
