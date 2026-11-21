import { Component, resource } from '@angular/core'; // experimental trong v20, stable v22

@Component({
  selector: 'app-users',
  template: `
    @if (users.isLoading()) {
      <p>Loading...</p>
    }
    @for (user of users.value(); track user.id) {
      <div>{{ user.name }}</div>
    }
  `
})
export class UsersComponent {
  userId = signal(1);

  users = resource({
    params: () => ({ userId: this.userId() }), // đúng: params (không phải request)
    loader: async ({ params }) => {
      const response = await fetch(`/api/users/${params.userId}`);
      return response.json();
    }
  });
}
