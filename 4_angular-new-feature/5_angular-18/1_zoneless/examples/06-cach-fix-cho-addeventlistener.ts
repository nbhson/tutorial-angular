constructor(private cd: ChangeDetectorRef) {}

ngOnInit() {
  button.addEventListener('click', () => {
    this.counter++;
    this.cd.detectChanges(); // Manual trigger change detection
  });
}
