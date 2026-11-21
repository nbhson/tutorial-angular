@ViewChildren(demoInput) demoInput: QueryList<demoInput>;

ngAfterViewInit() {
  this.demoInput.changes.subscribe(console.log)
}
