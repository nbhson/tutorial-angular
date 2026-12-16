// ✅ Angular 19 — flag bị XÓA hẳn, effect chỉ còn (fn, options)
// options còn lại: injector, manualCleanup, debugName... — KHÔNG còn allowSignalWrites
effect(() => {
  console.log(this.users());
  this.otherSignal.set('updated'); // Hoạt động bình thường!
});
