@Component({
  selector: 'app-register',
  imports: [FormField],
  template: `
    <form (submit)="onRegister($event)">
      <input [formField]="registerForm.firstName" placeholder="Tên" />
      <input [formField]="registerForm.lastName" placeholder="Họ" />
      <input [formField]="registerForm.email" placeholder="Email" />
      <button type="submit" [disabled]="registerForm().invalid()">Đăng ký</button>
    </form>
  `
})
export class RegisterComponent {
  model = signal({
    firstName: '',
    lastName: '',
    email: '',
    age: 0
  });

  registerForm = form(this.model, (f) => {
    required(f.firstName, { message: 'Tên là bắt buộc' });
    required(f.lastName, { message: 'Họ là bắt buộc' });
    required(f.email, { message: 'Email là bắt buộc' });
    email(f.email, { message: 'Email không hợp lệ' });
  });

  onRegister(event: Event) {
    event.preventDefault();
    if (this.registerForm().valid()) {
      console.log(this.model());
    }
  }
}
