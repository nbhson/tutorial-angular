@Component({
  selector: 'login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  // Tất cả fields đều non-nullable
  form = this.fb.group({
    email: ['', {
      validators: [Validators.required, Validators.email]
    }],
    password: ['', [Validators.required, Validators.minLength(8)]]
  });

  constructor(private fb: NonNullableFormBuilder) {}
}

// Reset trả về initial value, không phải null
this.form.get('email')?.reset();
console.log(this.form.value.email); // '' (not null)
