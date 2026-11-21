// FormControl không trả về null khi reset
export class AppComponent implements OnInit {
  formGroup = new FormGroup({
    street: new FormControl('', { nonNullable: true })
  });

  ngOnInit(): void {
    this.formGroup.get('street')?.reset();
    const street = this.formGroup.value.street;
    console.log(street); // '' (empty string, NOT null)
  }
}
