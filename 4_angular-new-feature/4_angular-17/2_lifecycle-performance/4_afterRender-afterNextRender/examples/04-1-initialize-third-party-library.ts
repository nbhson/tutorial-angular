constructor() {
  afterNextRender(() => {
    // Chạy MỘT LẦN sau render đầu tiên
    const el = this.chartContainer().nativeElement;
    new Chart(el, { /* config */ });
  });
}
