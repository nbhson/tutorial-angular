@Component({
  selector: 'app-demo',
  template: `
    <h1>Component của tôi</h1>
    <!-- Đây là comment HTML — đã hợp lệ từ trước v22 -->
    <p>Một số nội dung</p>
    @for (user of users(); track user.id) {
      <!-- Comment trong control flow cũng đã hợp lệ từ trước -->
      <li>{{ user.name }}</li>
    }
  `
})
export class DemoComponent {
  users = signal<User[]>([]);
}
