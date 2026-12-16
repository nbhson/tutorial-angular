// Trước Angular 22
{
  path: 'users/:userId',
  paramsInheritanceStrategy: 'always', // ← Giờ có thể bỏ
  children: [...]
}

// Angular 22 - cùng hành vi, ít cấu hình hơn
{
  path: 'users/:userId',
  children: [...] // Params kế thừa theo mặc định
}
