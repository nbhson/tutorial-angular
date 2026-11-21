@Component({
  selector: 'app-user-card',
  template: `
    <h3>{{ user.name }}</h3>
    <p>{{ user.email }}</p>
  `,
  // Từ v22 mặc định đã là OnPush — dòng này chỉ cần khi muốn ghi rõ hoặc opt-out
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserCardComponent {
  user = input.required<User>(); // signal input
}
