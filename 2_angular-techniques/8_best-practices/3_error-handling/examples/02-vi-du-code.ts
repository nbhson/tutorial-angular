// httpResource — đọc lỗi qua signal
const users = httpResource<User[]>(() => '/api/users');
// template: @if (users.error()) { <p>Load thất bại</p> }
