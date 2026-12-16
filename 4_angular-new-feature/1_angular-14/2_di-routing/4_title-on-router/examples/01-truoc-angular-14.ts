// Phải inject TitleService và gọi manual
@Component({ ... })
export class HomeComponent implements OnInit {
  constructor(private title: Title) {}

  ngOnInit() {
    this.title.setTitle('Home Page');
  }
}

// Route config không có title
const routes: Routes = [
  { path: '', component: HomeComponent }
];
