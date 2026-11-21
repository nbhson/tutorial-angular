import { FormControl, FormGroup, Validators } from '@angular/forms';

// Mot field don le
const nameCtrl = new FormControl('', [Validators.required, Validators.minLength(2)]);

// Mot nhom field (form dang nhap)
const loginForm = new FormGroup({
  email: new FormControl('', [Validators.required, Validators.email]),
  password: new FormControl('', [Validators.required, Validators.minLength(6)]),
});
