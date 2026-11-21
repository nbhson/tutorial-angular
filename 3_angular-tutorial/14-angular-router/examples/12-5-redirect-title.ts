export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent, title: 'Trang chu' },
  // redirect tham so: /old/:id -> /new/:id
  { path: 'old/:id', redirectTo: 'new/:id', pathMatch: 'full' },
  { path: 'new/:id', component: DetailComponent },
  { path: '**', component: NotFoundComponent },
];
