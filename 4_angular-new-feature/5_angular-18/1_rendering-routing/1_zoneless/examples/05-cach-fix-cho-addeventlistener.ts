constructor(private ngZone: NgZone) {}

ngOnInit() {
  button.addEventListener('click', () => {
    this.ngZone.run(() => {
      // Bây giờ code sẽ chạy trong NgZone
      this.counter++;
      // Và trigger change detection
    });
  });
}
