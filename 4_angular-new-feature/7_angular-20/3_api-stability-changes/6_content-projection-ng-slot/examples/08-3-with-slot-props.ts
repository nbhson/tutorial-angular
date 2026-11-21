@Component({
  selector: 'app-list',
  template: `
    <ul>
      @for (item of items(); track item.id) {
        <li>
          <ng-slot [props]="{ item, index: $index }">
            {{ item.name }}
          </ng-slot>
        </li>
      }
    </ul>
  `
})
export class ListComponent {
  items = input.required<any[]>();
}
