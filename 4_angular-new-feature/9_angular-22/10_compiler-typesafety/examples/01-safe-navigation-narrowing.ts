@Component({
  selector: 'app-strict-demo',
  template: `
    <!-- v22: ?. thu hẹp nullable đúng — không còn báo sai sau khi check -->
    @if (user()?.address?.city) {
      <span>{{ user()?.address?.city }}</span>
    }
  `
})
export class StrictDemoComponent {
  user = signal<User | null>(null);
}
