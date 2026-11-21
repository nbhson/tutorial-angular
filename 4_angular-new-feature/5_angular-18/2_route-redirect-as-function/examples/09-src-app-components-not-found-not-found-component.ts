@Component({
  selector: 'app-not-found',
  template: `<h2>404 Not Found</h2>`,
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NotFoundComponent implements OnInit { }
