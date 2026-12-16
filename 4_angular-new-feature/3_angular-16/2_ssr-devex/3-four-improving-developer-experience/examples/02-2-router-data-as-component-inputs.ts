// Route config
const routes = [
  {
    path: 'about',
    loadComponent: () => import('./about').then(m => m.AboutComponent),
    resolve: { contact: () => getContact() }
  }
];

// BẮT BUỘC: bật binding router data -> component input
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes, withComponentInputBinding())
  ]
});

// Component - route data tự động bind vào input
@Component(...)
export class AboutComponent {
  @Input() contact?: string;  // Auto-bound từ resolve/data/params
}
