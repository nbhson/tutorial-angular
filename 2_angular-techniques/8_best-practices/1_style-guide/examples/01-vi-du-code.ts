// ✅ Chuẩn v22
@Component({ selector: 'app-user-card' })
export class UserCard {
  private api = inject(UserApi);
  user = input.required<User>();
  deleted = output<number>();
}
