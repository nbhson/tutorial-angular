import { CanActivateFn, ActivatedRouteSnapshot } from '@angular/router';

// Guard có thể truy cập cả params của parent lẫn child
const postGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const userId = route.parent?.paramMap.get('userId');
  const postId = route.paramMap.get('postId');
  
  return canAccessPost(userId, postId);
};

const routes: Routes = [
  {
    path: 'users/:userId',
    component: UserLayoutComponent,
    children: [
      {
        path: 'posts/:postId',
        component: PostDetailComponent,
        canActivate: [postGuard]
        // Cả userId và postId đều có sẵn trong guard
      }
    ]
  }
];
