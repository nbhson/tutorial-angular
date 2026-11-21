// Angular 21 và trước đó - phải cấu hình tường minh
const routes: Routes = [
  {
    path: 'users/:userId',
    component: UserLayoutComponent,
    paramsInheritanceStrategy: 'always', // Thủ công!
    children: [
      {
        path: 'posts/:postId',
        component: PostDetailComponent
      }
    ]
  }
];
