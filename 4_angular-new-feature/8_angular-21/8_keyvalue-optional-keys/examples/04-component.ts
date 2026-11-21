@Component({
  selector: 'app-user-profile',
  template: `
    <h2>User Profile</h2>
    <div *ngFor="let item of user() | keyvalue">
      <strong>{{ item.key }}</strong>: {{ item.value }}
    </div>
  `
})
export class UserProfileComponent {
  user = signal<Partial<User>>({
    name: 'Nguyen Van A',
    age: 25,
    // isActive / email có thể vắng mặt — type vẫn đúng
  });
}
