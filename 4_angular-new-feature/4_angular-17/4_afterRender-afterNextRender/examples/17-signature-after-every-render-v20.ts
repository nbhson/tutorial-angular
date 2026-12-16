// Khai báo API after render hiện hành (v20+): afterEveryRender + AfterRenderOptions + AfterRenderRef — README mục "Version timeline"
// File chỉ chứa khai báo (declare) để tra cứu signature — không phải code chạy được.
// sau này (v20+) dùng tên afterEveryRender/afterNextRender hiện hành
// (dòng import thêm để file đứng một mình; export/generic thêm để khai báo hợp lệ TS — nội dung giữ nguyên từ README)

import type { Injector } from '@angular/core';

// Dạng callback — chạy ở phase mixedReadWrite (nên tránh nếu được)
export declare function afterEveryRender(callback: VoidFunction, options?: AfterRenderOptions): AfterRenderRef;

// Dạng spec — chỉ định rõ phase, nhận chuỗi giá trị truyền giữa các phase
export declare function afterEveryRender<E, W, M>(spec: {
  earlyRead?:      () => E;
  write?:          (e: E) => W;
  mixedReadWrite?: (w: W) => M;
  read?:           (m: M | W | E) => void;
}, options?: AfterRenderOptions): AfterRenderRef;

export interface AfterRenderOptions {
  injector?: Injector;        // mặc định: lấy injection context hiện tại
  manualCleanup?: boolean;    // mặc định false → tự hủy đăng ký theo DestroyRef
}

export interface AfterRenderRef {
  destroy(): void;            // method DUY NHẤT — hủy đăng ký callback
}
