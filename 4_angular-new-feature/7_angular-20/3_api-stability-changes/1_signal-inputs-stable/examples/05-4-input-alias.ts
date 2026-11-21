@Component({
  selector: 'app-dialog',
  template: `
    <div class="dialog" [class.open]="isOpen()">
      <ng-content />
    </div>
  `
})
export class DialogComponent {
  // Alias để backward compatibility
  isOpen = input<boolean>(false, { alias: 'open' });
}
