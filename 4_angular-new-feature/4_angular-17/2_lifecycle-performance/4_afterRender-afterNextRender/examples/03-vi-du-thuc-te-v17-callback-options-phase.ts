constructor() {
  // v17: mỗi phase là một afterRender riêng
  afterRender(() => {
    // Đọc kích thước TRƯỚC KHI thay đổi
    console.log(this.element()?.nativeElement.offsetHeight);
  }, { phase: 'earlyRead' });

  afterRender(() => {
    // Ghi thay đổi vào DOM
    const el = this.element()?.nativeElement;
    if (el) el.style.height = '100px';
  }, { phase: 'write' });

  afterRender(() => {
    // DOM đã render xong → an toàn đọc kết quả
    // Có thể dùng IntersectionObserver, getBoundingClientRect()...
    console.log(this.element()?.nativeElement.getBoundingClientRect());
  }, { phase: 'read' });
}
