// ✅ An toàn - chỉ đọc `query` làm trigger, ghi `results` không tạo loop
effect(() => {
  const q = this.query();              // READ → track query
  this.results.set(this.filterResults(q)); // WRITE → không track
});
