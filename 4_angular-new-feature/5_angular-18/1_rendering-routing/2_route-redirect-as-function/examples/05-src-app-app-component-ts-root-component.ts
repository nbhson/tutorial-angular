@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule, JsonPipe],
  template: `
    <div class="container">
      <section id="navigation">
        <a [routerLink]="['']">Home</a>
        <a [routerLink]="['/product']">Product</a>
        <a [routerLink]="['/category']">Category</a>
        <a [routerLink]="['/not-mapped-in-router-ts']">404</a>
      </section>

      <div id="router">
        <router-outlet />
      </div>

      <section id="app-info">
        <p>Current URL: {{router.url | json}}</p>
        <p>Current build: {{angularVersion.full}}</p>
      </section>
    </div>
  `,
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  router = inject(Router);
  angularVersion = VERSION;
}
