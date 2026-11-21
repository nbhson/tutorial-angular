// Debug navigation events
this.router.events.subscribe(event => {
  if (event instanceof NavigationStart) {
    console.log('Navigation started:', event.url);
  }
  if (event instanceof NavigationEnd) {
    console.log('Navigation ended:', event.url);
  }
  if (event instanceof NavigationCancel) {
    console.log('Navigation cancelled:', event.url);
  }
});
