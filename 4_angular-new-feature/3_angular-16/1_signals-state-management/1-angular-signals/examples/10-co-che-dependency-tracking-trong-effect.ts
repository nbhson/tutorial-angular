// Tạo effect trong injection context (field/constructor) - tự cleanup khi destroy
export class CounterComponent {
  constructor() {
    effect(() => {
      console.log(this.counter());
    });  // ✅ Tự destroy theo component, không cần manualCleanup
  }
}

// onCleanup callback - dọn tài nguyên mỗi lần effect chạy lại hoặc bị destroy
effect((onCleanup) => {
  const subscription = this.dataService.getData().subscribe();
  onCleanup(() => {
    subscription.unsubscribe();  // Cleanup khi effect chạy lại hoặc destroyed
  });
});
