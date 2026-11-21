@Component({
  selector: 'app-list',
  template: `
    <ul>
      @for (item of items(); track item.id) {
        <li
          [class.selected]="selectedItem()?.id === item.id"
          (click)="selectItem(item)"
        >
          {{ item.name }}
        </li>
      }
    </ul>
  `
})
export class ListComponent {
  items = signal([
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
    { id: 3, name: 'Item 3' },
  ]);

  // Auto-reset selection khi items thay đổi
  selectedItem = linkedSignal(() => {
    const current = this.selectedItem();
    if (current && this.items().some(i => i.id === current.id)) {
      return current; // Giữ selection hiện tại
    }
    return null; // Reset nếu item không còn tồn tại
  });

  selectItem(item: any) {
    this.selectedItem.set(item);
  }
}
