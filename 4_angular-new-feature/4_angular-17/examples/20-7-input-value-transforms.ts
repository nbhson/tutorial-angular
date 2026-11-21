@Component({
  selector: 'my-expander',
  template: `...`
})
export class Expander {
  // Cũ: <my-expander expanded/> sẽ truyền string thay vì boolean
  // Mới: transform tự động convert string → boolean
  @Input({ transform: booleanAttribute }) expanded: boolean = false;

  // Signal input style (v17.2+ preview):
  // readonly expanded = input(false, { transform: booleanAttribute });
}
