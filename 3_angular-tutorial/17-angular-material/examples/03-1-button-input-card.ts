// login-material.component.ts
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  standalone: true,
  imports: [
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatCardModule,
    ReactiveFormsModule,
  ],
  template: `
    <mat-card class="login-card">
      <mat-card-header><mat-card-title>Dang nhap</mat-card-title></mat-card-header>
      <mat-card-content>
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Email</mat-label>
            <input matInput formControlName="email" type="email" />
            <mat-error>Email bat buoc hoac sai dinh dang</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Mat khau</mat-label>
            <input matInput formControlName="password" type="password" />
            <mat-error>It nhat 6 ki tu</mat-error>
          </mat-form-field>

          <button matButton="filled" type="submit" [disabled]="loginForm.invalid">
            Dang nhap
          </button>
        </form>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .login-card { max-width: 400px; margin: 40px auto; padding: 16px; }
    .full-width { width: 100%; }
  `],
})
export class LoginMaterialComponent {
  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

  onSubmit() {
    if (this.loginForm.valid) {
      console.log(this.loginForm.getRawValue());
    }
  }
}
