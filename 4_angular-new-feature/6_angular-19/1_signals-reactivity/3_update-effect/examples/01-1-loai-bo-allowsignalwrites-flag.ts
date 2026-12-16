// ❌ Trước Angular 19 — phải khai báo flag
effect(
  () => {
    console.log(this.users());
    this.otherSignal.set('updated'); // Error nếu không có flag!
  },
  { allowSignalWrites: true } // Bắt buộc phải có
);
