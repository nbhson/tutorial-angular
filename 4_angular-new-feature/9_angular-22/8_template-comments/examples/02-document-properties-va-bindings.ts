@Component({
  selector: 'app-user-card',
  template: `
    <app-user-card
      // ID hiển thị, lấy từ route param
      [userId]="userId()"
      /* TODO: chuyển sang signal input transform khi lên v23 */
      [showAvatar]="showAvatar()"
    />
  `
})
export class UserListComponent {
  userId = signal(1);
  showAvatar = signal(true);
}
