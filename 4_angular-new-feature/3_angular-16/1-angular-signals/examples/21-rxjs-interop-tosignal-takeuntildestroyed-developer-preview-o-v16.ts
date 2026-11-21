import { toSignal, takeUntilDestroyed } from '@angular/core/rxjs-interop';

// Observable → Signal
export class UserComponent {
  private userService = inject(UserService);

  // ❌ RxJS thuần - phải subscribe/unsubscribe thủ công
  // users$ = this.userService.getUsers();

  // ✅ toSignal - tự unsubscribe theo DestroyRef
  users = toSignal(this.userService.getUsers(), { initialValue: [] });
  // template: @for (u of users(); track u.id) { ... }

  constructor() {
    // ✅ takeUntilDestroyed - thay cho takeUntil/ngOnDestroy boilerplate
    this.userService.getUsers()
      .pipe(takeUntilDestroyed())
      .subscribe(users => console.log(users));
  }
}
