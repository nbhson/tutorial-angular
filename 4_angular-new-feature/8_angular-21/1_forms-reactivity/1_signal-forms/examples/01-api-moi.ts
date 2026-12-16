import { form, required, minLength, maxLength } from '@angular/forms/signals';

// Tạo signal model
const person = signal<PersonForm>({
  name: '',
  surname: '',
  telephoneNumber: null
});

// Tạo signal form từ model
const personForm = form(person, (path) => {
  required(path.name);
  required(path.surname);
  minLength(path.name, 3);
  maxLength(path.surname, 40);
});
