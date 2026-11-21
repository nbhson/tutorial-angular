@Component({
  template: `<button (click)="onClick()">Click</button>`
})
class MyComponent {
  onClick() {
    // Tự động chạy trong NgZone vì:
    // 1. Angular đã wrap event binding
    // 2. Zone.js theo dõi event này
    // 3. Trigger change detection sau khi handler thực thi
  }
}
