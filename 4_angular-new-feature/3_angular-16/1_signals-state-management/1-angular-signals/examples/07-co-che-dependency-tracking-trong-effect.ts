effect(() => {
  const q = this.query();                    // ✅ READ → được track làm dependency
  this.results.set(this.filterResults(q));   // ❌ GHI → KHÔNG được track
});
// → Effect chỉ chạy lại khi `query` thay đổi, KHÔNG chạy lại khi `results` thay đổi
