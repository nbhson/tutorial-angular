import { Routes } from '@angular/router';

// Angular 22: kế thừa params là mặc định
const routes: Routes = [
  {
    path: 'users/:userId',
    component: UserLayoutComponent,
    children: [
      {
        path: 'posts/:postId',
        component: PostDetailComponent
        // postId có sẵn tự động
        // userId CŨNG có sẵn (kế thừa từ parent)
      },
      {
        path: 'settings',
        component: UserSettingsComponent
        // userId cũng có sẵn ở đây
      }
    ]
  }
];
