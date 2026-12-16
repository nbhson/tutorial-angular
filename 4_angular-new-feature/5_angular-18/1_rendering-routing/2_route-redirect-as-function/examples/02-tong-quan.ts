{
  path: 'dashboard',
  redirectTo: ({ queryParams }) => {
    // Logic phức tạp dựa trên runtime conditions
    return queryParams['admin'] ? '/admin/dashboard' : '/user/dashboard';
  },
}
