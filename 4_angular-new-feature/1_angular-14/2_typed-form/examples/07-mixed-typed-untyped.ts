export class AppComponent implements OnInit {
  formGroup = new FormGroup({
    street: new FormControl(''),
    no: new FormControl(0),
    postalCode: new UntypedFormControl() // Bất kỳ type nào
  });

  ngOnInit(): void {
    const street = this.formGroup.value.street;  // string | null
    const no = this.formGroup.get('no')?.value;   // number | null
    this.formGroup.get('postalCode')?.setValue(12345);  // ✅
    this.formGroup.get('postalCode')?.setValue('ABC123'); // ✅ UntypedFormControl
  }
}
