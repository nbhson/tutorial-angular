@Component({
  selector: 'app-home',
  template: `<h2>Home Component</h2>`,
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent implements OnInit { }
