import { httpResource } from '@angular/common/http';

const userId = signal(1);

// request bắt buộc là function reactive:
const user = httpResource<User>(() => ({
  url: `/api/users/${userId()}`,
  method: 'GET',
  // parse (không phải map) để transform raw response:
  parse: (res) => res as User,
}));
