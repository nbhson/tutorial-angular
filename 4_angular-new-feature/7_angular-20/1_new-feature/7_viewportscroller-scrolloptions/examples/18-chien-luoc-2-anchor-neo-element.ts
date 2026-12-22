// Chiến lược 2 — Đổi đơn vị đo: neo ELEMENT, không neo pixel.
// Trang đổi kích thước sau khi data về cũng mặc kệ — user đáp đúng chỗ đọc dở.
// Đây là chỗ ScrollOptions v20 (#61002) tham chiến: scrollToAnchor(id, { behavior }) —
// SSR-safe, không cần đụng window (xem lesson mục "API đúng").

// ---- lúc rời trang: ghi nhớ id phần tử đang giữa viewport ----
private lastVisibleId?: string;

constructor() {
  const io = new IntersectionObserver(
    (entries) => entries.filter(e => e.isIntersecting)
      .forEach(e => this.lastVisibleId = (e.target as HTMLElement).id),
    { rootMargin: '-45% 0px -45% 0px' }, // chỉ coi là "đang đọc" nếu nằm giữa màn hình
  );
  afterNextRender(() => document.querySelectorAll('[data-spy]')
    .forEach(el => io.observe(el)));
  effect(() => { this.items(); queueMicrotask(() => this.rearmSpy(io)); }); // DOM đổi → re-observe
}

saveAnchor(): void {
  if (this.lastVisibleId) sessionStorage.setItem('list-anchor', this.lastVisibleId);
}

// ---- khi back: chờ data render xong RỒI mới neo ----
restoreAnchor(scroller: ViewportScroller): void {
  const id = sessionStorage.getItem('list-anchor');
  if (id) scroller.scrollToAnchor(id, { behavior: 'smooth', block: 'center' });
  // ← smooth ở đây là "cú sửa sai có giải thích": user thấy app đang đưa mình về đúng chỗ,
  //   thay vì nhảy tức thì trông như lỗi. Trước v20 phải nhảy hoặc hack CSS global.
}

// Vì sao chắc ăn hơn pixel: position = f(layout) — layout đổi thì pixel sai,
// nhưng "item #42" vẫn là item #42. Đo bằng thứ không đổi = đúng 100% theo nghĩa user.
// (Chiến lược 3 cùng triết lý: virtual scroll lưu INDEX — xem 24-table-virtual-scroll.)
