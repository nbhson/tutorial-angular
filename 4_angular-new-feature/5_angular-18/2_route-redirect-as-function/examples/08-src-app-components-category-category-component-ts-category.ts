@Component({
  selector: 'app-category',
  template: `<h2>Category Component</h2>`,
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CategoryComponent implements OnInit { }
