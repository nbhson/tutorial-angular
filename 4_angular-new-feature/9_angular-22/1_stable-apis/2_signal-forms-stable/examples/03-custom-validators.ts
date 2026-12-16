import { form, required, minLength, maxLength, pattern } from '@angular/forms/signals';

const userForm = form(
  signal({ username: '', password: '' }),
  (f) => {
    required(f.username, { message: 'Username là bắt buộc' });
    minLength(f.username, { min: 3, message: 'Tối thiểu 3 ký tự' });
    maxLength(f.username, { max: 20, message: 'Tối đa 20 ký tự' });
    required(f.password, { message: 'Mật khẩu là bắt buộc' });
    pattern(f.password, { 
      pattern: /^(?=.*[A-Z])(?=.*[0-9])/, 
      message: 'Phải chứa chữ hoa và số' 
    });
  }
);
