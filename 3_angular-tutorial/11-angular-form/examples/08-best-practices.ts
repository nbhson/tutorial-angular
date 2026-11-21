// Custom validator: mat khau phai chua ky tu dac biet
function passwordValidator(control: AbstractControl) {
  const value = control.value as string;
  if (!/[!@#$%^&*]/.test(value)) {
    return { passwordStrength: true };
  }
  return null;
}

const passwordCtrl = new FormControl('', [Validators.required, passwordValidator]);
