counter = signal(0);
multiplier = signal(5);

// ❌ SAI - dependency bị mất khi multiplier() < 10 vì counter() không được gọi
derivedCounter = computed(() => {
  if (this.multiplier() < 10) return 0;
  return this.counter() * this.multiplier();  // counter() không được gọi ở nhánh này!
});

// ✅ ĐÚNG - luôn đọc signal nguồn trong mọi nhánh nếu muốn giữ dependency
derivedCounter = computed(() => {
  const count = this.counter();
  if (this.multiplier() < 10) return 0;
  return count * this.multiplier();
});
