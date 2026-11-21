// login.component.ts
import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
      <div>
        <label>Email</label>
        <input formControlName="email" type="email" />
        <!-- Hien thi loi khi email bi loi va user da touched field nay -->
        @if (loginForm.get('email')?.touched && loginForm.get('email')?.invalid) {
          <span class="error">
            @if (loginForm.get('email')?.errors?.['required']) { Email bat buoc. }
            @if (loginForm.get('email')?.errors?.['email']) { Email khong dung dinh dang. }
          </span>
        }
      </div>

      <div>
        <label>Mat khau</label>
        <input formControlName="password" type="password" />
        @if (loginForm.get('password')?.touched && loginForm.get('password')?.invalid) {
          <span class="error">
            @if (loginForm.get('password')?.errors?.['required']) { Mat khau bat buoc. }
            @if (loginForm.get('password')?.errors?.['minlength']) {
              Mat khau it nhat {{ loginForm.get('password')?.errors?.['minlength'].requiredLength }} ki tu.
            }
          </span>
        }
      </div>

      <button type="submit" [disabled]="loginForm.invalid || isLoading">
        {{ isLoading ? 'Dang nhap...' : 'Dang nhap' }}
      </button>

      @if (errorMessage) {
        <div class="error-banner">{{ errorMessage }}</div>
      }
    </form>
  `,
  styles: [`
    .error { color: red; font-size: 0.875rem; }
    .error-banner { background: #fee; border: 1px solid red; padding: 8px; margin-top: 8px; }
    button:disabled { opacity: 0.6; cursor: not-allowed; }
  `]
})
export class LoginComponent {
  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

  isLoading = false;
  errorMessage = '';

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched(); // Hien thi tat ca loi
      return;
    }
    // Lay gia tri form
    const { email, password } = this.loginForm.getRawValue();
    console.log('Submit:', email, password);
    // Call API...
  }
}
