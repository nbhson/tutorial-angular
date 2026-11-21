// Cũ - phải dùng markForCheck()
num = 1;
private cdr = inject(ChangeDetectorRef);
ngOnInit() {
  setInterval(() => {
    this.num++;
    this.cdr.markForCheck();  // Manual!
  }, 1000);
}

// Mới - dùng signal
num = signal(1);
ngOnInit() {
  setInterval(() => {
    this.num.update(v => v + 1);  // Auto!
  }, 1000);
}
