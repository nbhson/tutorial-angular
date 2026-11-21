// component.ts
@Component({
  selector: 'app-form',
  template: `
    <input [(ngModel)]="name" />
    <p>{{ name }}</p>
  `
})
export class FormComponent {
  name = '';
}
