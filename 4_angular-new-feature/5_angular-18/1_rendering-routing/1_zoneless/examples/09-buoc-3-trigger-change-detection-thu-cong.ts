constructor(private cdr: ChangeDetectorRef) {}

incrementCounter() {
  this.counter++;
  this.cdr.markForCheck(); // Đánh dấu component cần check
}
