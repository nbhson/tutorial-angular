@Component({
  selector: 'app-user',
  template: `
    @if (user.isLoading()) {
      <p>Loading...</p>
    } @else if (user.error()) {
      <p>Error: {{ user.error() }}</p>
    } @else {
      <h2>{{ user.value()?.name }}</h2>
      <p>{{ user.value()?.email }}</p>
    }
  `
})
export class UserComponent {
  userId = signal(1);

  user = httpResource<User>(() => ({
    url: `/api/users/${this.userId()}`
  }));
}
