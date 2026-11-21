@Component({
  selector: 'app-dialog',
  template: `
    <div class="dialog">
      <div class="header">
        <ng-slot name="header">Dialog Title</ng-slot>
      </div>
      <div class="body">
        <ng-slot>Dialog body content</ng-slot>
      </div>
      <div class="footer">
        <ng-slot name="footer">
          <button>Close</button>
        </ng-slot>
      </div>
    </div>
  `
})
export class DialogComponent {}
