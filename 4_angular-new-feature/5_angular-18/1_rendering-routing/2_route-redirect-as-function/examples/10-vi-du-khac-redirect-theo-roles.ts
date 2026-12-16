import {inject} from '@angular/core';
import type {RedirectFunction} from '@angular/router';

export const redirectByRole: RedirectFunction = () => {
  const userService = inject(UserService);
  const user = userService.currentUser();

  if (user?.isAdmin) {
    return '/admin/dashboard'; // absolute
  } else if (user?.isEditor) {
    return '/editor/dashboard'; // absolute
  } else {
    return '/unauthorized';
  }
};

// dùng: { path: 'dashboard', redirectTo: redirectByRole, pathMatch: 'full' }
