// component.ts
@Component({
  selector: 'app-list',
  template: `
    <p>{{ items.length }}</p>
    <p>{{ getFirstItem().name }}</p>
  `
})
export class ListComponent {
  items: Item[] = [];

  getFirstItem(): Item | undefined {
    return this.items[0];
  }
}
