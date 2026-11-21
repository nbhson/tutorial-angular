// component.ts
@Component({
  selector: 'app-user',
  template: `
    <p>{{ user.name }}</p>
    <p>{{ user.age }}</p>
  `
})
export class UserComponent {
  @Input({ required: true }) user!: { name: string; age: number };
}
