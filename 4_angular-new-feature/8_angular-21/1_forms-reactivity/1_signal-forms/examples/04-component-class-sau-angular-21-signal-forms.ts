import { form, required, minLength, maxLength } from '@angular/forms/signals';

export class App {
  // Tạo signal model — không cần OnInit
  protected readonly person = signal<PersonForm>({
    name: '',
    surname: '',
    telephoneNumber: null
  });

  // Tạo signal form với schema validation
  protected readonly personForm = form(this.person, (path) => {
    required(path.name);
    required(path.surname);
    minLength(path.name, 3);
    maxLength(path.surname, 40);
  });

  protected onSubmit() {
    if (this.personForm().valid()) {
      console.log('Form submitted:', this.person());
    }
  }

  // Cập nhật giá trị tự động sync với model
  changePersonName(value: string) {
    this.personForm.name().value.set(value);
    console.log(this.person());
    // → {name: 'John', surname: '', telephoneNumber: null}
  }
}
