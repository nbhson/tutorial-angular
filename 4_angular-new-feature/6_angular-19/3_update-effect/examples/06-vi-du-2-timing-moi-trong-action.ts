@Component({...})
export class TimingComponent {
  counter = signal(0);

  constructor() {
    effect(() => {
      // Chạy SAU khi DOM đã cập nhật
      // (không còn quá sớm như microtask)
      console.log('Counter:', this.counter());
      this.updateChart(); // DOM-safe operation
    });
  }

  increment() {
    this.counter.update(v => v + 1);
    // Effect chạy trong cùng change detection cycle
    // → DOM đã được update
  }
}
