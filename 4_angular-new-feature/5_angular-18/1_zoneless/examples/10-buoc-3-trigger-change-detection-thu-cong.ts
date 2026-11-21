constructor(private appRef: ApplicationRef) {}

updateState() {
  this.message = 'Updated State';
  this.appRef.tick(); // Trigger change detection toàn cục
}
