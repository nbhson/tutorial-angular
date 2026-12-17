// MINH HỌA CODE SAI — KHÔNG SỬ DỤNG (nửa ❌): sau nửa SAI là nửa ✅ ĐÚNG — tham khảo đối chiếu, đừng chạy nguyên file
// Hack `setTimeout` chờ DOM / né ECBAIHBC vs after render hooks — README mục "Vì sao setTimeout(0) từng chạy được (và vì sao nó hết linh)"

import { Component, DestroyRef, ElementRef, afterNextRender, afterRenderEffect, inject, signal } from '@angular/core';

// ─────────────────────────────❌ HACK CŨ ─────────────────────────────
// Chạy được nhờ "ăn may kiến trúc": Zone.js gọi thêm CD tick sau khi macrotask dứt.
// Ba chỗ nó sập: zoneless (hết trigger → đọc DOM cũ), SSR (vẫn chạy trên server → ReferenceError),
// và DOM đến muộn (HTTP / @defer → đúng turn, sai thời điểm).
@Component({ selector: 'app-legacy-hack', template: `<canvas #chart></canvas>` })
export class LegacyHackComponent {
  chart: any;
  dirty = false;
  count = signal(0);

  ngAfterViewInit() {
    setTimeout(() => {
      // 💥 SSR: document / window không tồn tại — không có gì bảo vệ dòng này
      this.chart = new (window as any).Chart(document.querySelector('canvas'));
    });
  }

  ngAfterViewChecked() {
    if (this.dirty) {
      // Né ExpressionChangedAfterItHasBeenCheckedError bằng cách đùn việc sang macrotask
      setTimeout(() => this.count.set(this.count() + 1));

      // ❌ Microtask KHÔNG thay được: then() chạy khi call stack đồng bộ dứt, tick chưa đóng
      //    → checkNoChanges() vẫn bắt được → vẫn ăn ECBAIHBC
      Promise.resolve().then(() => this.count.set(this.count() + 1));
    }
  }
}

// ─────────────────────────────✅ BẢN HỢP ĐỒNG ─────────────────────────────
// Ý định "chờ DOM rồi chạm DOM" → afterNextRender: chạy 1 lần, CHỈ trên browser,
// sau khi toàn bộ cây view đã render. Không giả định nào về zone.
@Component({ selector: 'app-chart', template: `<canvas></canvas>` })
export class ChartComponent {
  private el = inject(ElementRef);
  private destroyRef = inject(DestroyRef);
  private chart: any;

  constructor() {
    // Cú pháp v17 (callback form → phase mixedReadWrite).
    // v18.1+ viết tường minh: afterNextRender({ write: () => ... }) — hoặc v17: { phase: AfterRenderPhase.Write }
    afterNextRender(() => {
      this.chart = new (window as any).Chart(this.el.nativeElement);
    });

    // Resource tạo bên trong callback → dispose bằng DestroyRef.onDestroy
    this.destroyRef.onDestroy(() => this.chart?.destroy());
  }
}

// Ý định "sửa state sau khi render" → đây là việc của effect, KHÔNG phải của hook render.
// afterRenderEffect (v19 experimental, v20 stable): chỉ chạy khi dependency đổi, mặc dù nó vẫn ở sau render.
@Component({ selector: 'app-total', template: `{{ total() }}` })
export class TotalComponent {
  count = signal(0);
  total = signal(0);

  constructor() {
    afterRenderEffect(() => this.total.set(this.total() + this.count()));
  }
}
