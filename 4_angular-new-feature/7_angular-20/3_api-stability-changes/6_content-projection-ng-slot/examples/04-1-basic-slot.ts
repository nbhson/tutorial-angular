@Component({
  selector: 'app-card',
  template: `
    <div class="card">
      <ng-slot>Default content</ng-slot>
    </div>
  `
})
export class CardComponent {}
