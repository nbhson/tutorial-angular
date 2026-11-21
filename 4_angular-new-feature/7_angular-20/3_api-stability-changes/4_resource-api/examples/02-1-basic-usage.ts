@Component({
  selector: 'app-user-profile',
  template: `
    @if (profile.isLoading()) {
      <p>Loading...</p>
    } @else if (profile.error()) {
      <p>Error: {{ profile.error() }}</p>
    } @else {
      <h2>{{ profile.value()?.name }}</h2>
      <p>{{ profile.value()?.email }}</p>
    }
  `
})
export class UserProfileComponent {
  userId = signal(1);

  profile = resource({
    params: () => ({ id: this.userId() }),
    loader: async ({ params }) => {
      const res = await fetch(`/api/users/${params.id}`);
      return res.json();
    }
  });
}
