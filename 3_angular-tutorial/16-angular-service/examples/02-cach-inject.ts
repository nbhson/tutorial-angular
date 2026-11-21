// Cach hien dai (v14+): inject() — dung duoc o bat ky dau co injection context
import { inject } from '@angular/core';

export class MyComponent {
  private userService = inject(UserService);
}

// Cach cu (van con dung rat pho bien): constructor injection
export class MyOldComponent {
  constructor(private userService: UserService) {}
}
