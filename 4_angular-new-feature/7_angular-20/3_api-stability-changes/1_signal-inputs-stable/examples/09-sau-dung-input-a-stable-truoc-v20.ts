@Component({
  selector: 'app-user',
  template: `<p>{{ name() }}</p>`
})
export class UserComponent {
  name = input<string>('');
  age = input<number>(0);

  constructor() {
    effect(() => {
      console.log('Name:', this.name());
    });
  }
}
