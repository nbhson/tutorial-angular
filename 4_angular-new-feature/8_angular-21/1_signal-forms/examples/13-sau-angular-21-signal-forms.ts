// Component class — gọn gàng, không cần OnInit
export class App {
  protected readonly person = signal<PersonForm>({
    name: '',
    surname: '',
    telephoneNumber: null
  });

  protected readonly personForm = form(this.person, (path) => {
    required(path.name);
    required(path.surname);
    minLength(path.name, 3);
    maxLength(path.surname, 40);
  });
}
