@Component({
  template: `
    @for (item of users$ | async; track item.id) {
      <app-user-row [user]="item" />
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserListComponent {
  users$ = inject(UserService).getAll();
}
