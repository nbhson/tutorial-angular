@Component({
  template: `
    <p>Bạn là: {{ count() }}</p>       <!-- chỉ render lại khi count đổi -->
    <button (click)="inc()">+1</button>
  `,
})
export class CounterComponent {
  count = signal(0);
  inc() { this.count.update((c) => c + 1); }
}
