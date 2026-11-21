// Component class - chỉ chứa business logic
export class AppComponent {
  user = signal<User | null>(null);
  items = signal<Item[]>([]);
}
