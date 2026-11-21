@Component({ ... })
export class ExampleComponent {
  count = signal(0);

  // ✅ computed - tạo derived value, đọc signal, trả về signal mới
  double = computed(() => this.count() * 2);

  // ❌ computed KHÔNG được dùng cho side effect
  // computed(() => { console.log(this.count()); });  // SAI!

  // ✅ effect - thực hiện side effect, đọc signal, không trả về gì
  // constructor() {
  //   effect(() => { console.log('count changed:', this.count()); });
  // }

  // ❌ effect KHÔNG được dùng cho derived value
  // double = effect(() => this.count() * 2);  // SAI!

  // ✅ update/set - thay đổi signal, KHÔNG đọc signal
  increment() {
    this.count.update(v => v + 1);
  }
}
