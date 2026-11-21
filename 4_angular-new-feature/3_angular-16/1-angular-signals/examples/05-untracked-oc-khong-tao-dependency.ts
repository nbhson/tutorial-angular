derivedCounter = computed(() => {
  return untracked(() => this.counter()) * 10;  // Đọc counter nhưng không tạo dependency
});
