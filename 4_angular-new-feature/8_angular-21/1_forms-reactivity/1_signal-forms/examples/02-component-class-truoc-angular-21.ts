export class App implements OnInit {
  private readonly _fb = inject(FormBuilder);
  protected form!: PersonForm;

  ngOnInit() {
    this.initForm();
  }

  protected onSubmit() {
    if (this.form.valid) {
      console.log('Form submitted:', this.form.value);
    }
  }

  private initForm() {
    this.form = this._fb.group({
      name: this._fb.nonNullable.control('', [
        Validators.required,
        Validators.minLength(3)
      ]),
      surname: this._fb.nonNullable.control('', [
        Validators.required,
        Validators.maxLength(10)
      ]),
      telephoneNumber: this._fb.control(null, Validators.required),
    });
  }
}
