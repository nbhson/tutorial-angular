@Component({
  selector: 'app-button',
  imports: [NgClass],
  template: `
    <button [ngClass]="{
              'isNew': isNew()
    }">Click me</button>  <!-- trước migration -->
  `,
})
export class ButtonComponent {
  protected readonly isNew = signal(true);
}
