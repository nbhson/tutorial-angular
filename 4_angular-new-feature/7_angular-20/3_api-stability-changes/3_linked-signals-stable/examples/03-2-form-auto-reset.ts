@Component({
  selector: 'app-form',
  template: `
    <select [value]="selectedCategory()" (change)="onCategoryChange($event)">
      @for (cat of categories(); track cat) {
        <option [value]="cat">{{ cat }}</option>
      }
    </select>
    <input [value]="filter()" (input)="filter.set($any($event.target).value)" />
  `
})
export class FormComponent {
  categories = signal(['All', 'Electronics', 'Clothing', 'Food']);

  selectedCategory = signal('All');
  filter = linkedSignal(() => this.selectedCategory());

  onCategoryChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedCategory.set(value);
    // filter tự reset về category name
  }
}
