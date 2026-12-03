// ============================================================================
// READ-ONLY SIGNALS — Angular Signal
// ============================================================================
//
// 3 cách tạo read-only signal:
//   1. computed() — tự động read-only
//   2. asReadonly() — chuyển writable → read-only
//   3. input() — signal input (chỉ đọc từ parent)
//
// ============================================================================

// ============================================================================
// 1. computed() — tự động read-only
// ============================================================================

counter = signal(0);

const derived = computed(() => this.counter() * 10);
// derived.set(50);  // ❌ Compile error — computed không có setter

// ============================================================================
// 2. asReadonly() — chuyển writable → read-only
// ============================================================================

readonlyCounter = this.counter.asReadonly();
// readonlyCounter.set(5);  // ❌ Compile error — read-only không có setter

// ============================================================================
// 3. input() — signal input (chỉ đọc từ parent)
// ============================================================================

// @Component({
//   selector: 'app-counter',
//   template: `{{ count() }}`
// })
// export class CounterComponent {
//   count = input.required<number>();
// }
<<<<<<< HEAD
// this.count.set(10);  // ❌ Compile error — input không có setter
=======
// this.count.set(10);  // ❌ Compile error — input không có setter
>>>>>>> 8bf3eac1e47445c030c93df3a016c18b167d41ae
