import { afterRenderEffect, AfterRenderPhase } from '@angular/core';

// Chạy ít nhất 1 lần sau lần render kế tiếp, sau đó chỉ chạy lại khi signal đổi
const ref: AfterRenderRef = afterRenderEffect((onCleanup) => {
  // Đọc signal ở đây — Angular tự track dependency
  const value = this.someSignal();
  // Side effect sau render khi value thay đổi
  doSomething(value);

  onCleanup(() => cleanup(value));
},
// options mở rộng — chọn phase đọc/ghi DOM:
{ injector, debugName, phase: 'mixedReadWrite' /* | 'earlyRead' | 'write' | 'read' */ });

// Hủy khi không cần nữa
ref.destroy();
