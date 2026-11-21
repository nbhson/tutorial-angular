@Component({
  selector: 'app-parent',
  imports: [UserCardComponent, ProductComponent, DialogComponent],
  template: `
    <app-user-card [name]="userName()" [age]="userAge()" />
    <app-dialog [open]="showDialog()">
      <p>Hello!</p>
    </app-dialog>
  `
})
export class ParentComponent {
  userName = signal('Alice');
  userAge = signal(30);
  showDialog = signal(false);
}
