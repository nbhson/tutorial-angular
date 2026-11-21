export class UserRowComponent {
  user = input.required<User>();
  selected = model(false); // two-way bằng signal
  onSelect = output<void>();
}
