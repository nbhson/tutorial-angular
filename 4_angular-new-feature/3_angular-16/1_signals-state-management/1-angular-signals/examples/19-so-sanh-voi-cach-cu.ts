// ❌ Cách cũ (OnPush) - service thay đổi, component KHÔNG tự update
// Phải dùng markForCheck() thủ công
increment() {
  this.counterService.incrementCounter();
  this.cdr.markForCheck();  // ← phải gọi thủ công!
}

// ✅ Cách mới (Signals) - TỰ ĐỘNG update, không cần markForCheck()
export class AppComponent {
  private counterService = inject(CounterService);

  increment() {
    this.counterService.incrementCounter();  // ← Done! Tự update
  }
}
