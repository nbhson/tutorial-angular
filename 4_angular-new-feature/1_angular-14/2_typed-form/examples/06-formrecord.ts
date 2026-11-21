// FormGroup với TValue không biết khi tạo
const addressForm = new FormRecord<AbstractControl<string>>({});

// Thêm controls động
addressForm.addControl('street', new FormControl(''));
addressForm.addControl('city', new FormControl(''));

// Type-safe khi add
addressForm.addControl('no', new FormControl(0)); // ❌ ERROR
