export const routes: Routes = [
  {
    path: 'list',
    component: ListComponent,
  }
];

// Debug navigation flow bằng Router.events:
this.router.events.subscribe(event => {
  if (event instanceof NavigationCancel) {
    console.log('Navigation cancelled:', event.url, event.reason);
  }
});
