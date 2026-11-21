// routes.ts - redirect cứng / sync fn (đã có từ trước)
{
  path: 'dashboard',
  redirectTo: 'login',
  pathMatch: 'full'
}

// Hoặc phải tạo guard riêng
{
  path: 'dashboard',
  component: DashboardRedirectComponent,  // Component trung gian
}
