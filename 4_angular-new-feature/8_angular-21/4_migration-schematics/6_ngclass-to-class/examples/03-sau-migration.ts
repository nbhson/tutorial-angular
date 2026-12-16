@Component({
  selector: 'app-button',
  // imports: [NgClass] — không cần nữa!
  template: `
    <button [class]="{
              'isNew': isNew()
    }">Click me</button>  <!-- sau migration -->
  `,
})
export class ButtonComponent {
  protected readonly isNew = signal(true);
}
