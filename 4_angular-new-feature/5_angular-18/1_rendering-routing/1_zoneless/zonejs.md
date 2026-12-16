# Tại sao angular lại tự động run detection trên (click) mà addEventListener thì lại không?

> Phạm vi bài này: **Zone app (có zone.js, dùng `NgZone.run`)** vs **zoneless app (v18 experimental, không có zone.js)**.
> - **Zone app**: `NgZone.run()` / `ChangeDetectorRef` đều trigger được change detection; `(click)` binding được Zone.js patch nên auto-detect, còn native `addEventListener` thì không.
> - **Zoneless app**: không có `NgZone` — chỉ các triggers của `ChangeDetectionScheduler` mới schedule được (bound listeners trong template, signal update, `markForCheck()`/`detectChanges()`, `setInput()`, attach/remove view, render hook). `NgZone.run()` không còn ý nghĩa, phải dùng `ChangeDetectorRef` hoặc Signals.

Đây là một câu hỏi rất hay về cơ chế hoạt động bên trong của Angular. Ví von nhanh: zone.js giống như hệ thống camera canh toàn bộ tòa nhà — mọi cử động qua cổng chính (Angular binding) camera đều thấy và báo security; nhưng ai bò qua cửa sổ (native `addEventListener`) thì camera không ghi hình.

## ngZone

Mục này so sánh hai lối vào: Angular Event Binding và addEventListener thuần. Đọc để hiểu vì sao một bên được tự động detect, một bên thì không.

1. Angular Event Binding

> 📄 **Code ví dụ:** [`examples/01-ngzone.ts`](examples/01-ngzone.ts)

Với Angular Event Binding

> 📄 **Code ví dụ:** [`examples/02-ngzone.ts`](examples/02-ngzone.ts)
2. addEventListener

> 📄 **Code ví dụ:** [`examples/03-ngzone.ts`](examples/03-ngzone.ts)

Với JS addEventListener

> 📄 **Code ví dụ:** [`examples/04-ngzone.ts`](examples/04-ngzone.ts)

## Cách fix cho addEventListener:

Mục này nói về hai cách "đưa cửa sổ về đúng cổng chính" để change detection chạy lại.

Sử dụng NgZone:

> 📄 **Code ví dụ:** [`examples/05-cach-fix-cho-addeventlistener.ts`](examples/05-cach-fix-cho-addeventlistener.ts)

Sử dụng ChangeDetectorRef:

> 📄 **Code ví dụ:** [`examples/06-cach-fix-cho-addeventlistener.ts`](examples/06-cach-fix-cho-addeventlistener.ts)

> **Tóm gọn 1 câu:** `addEventListener` đi "cửa sổ" nên zone.js không thấy — bọc bằng `NgZone.run()` hoặc tự gọi `ChangeDetectorRef` là camera ghi hình lại bình thường.

## Flow của Event Processing:

Mục này cho thấy hai luồng xử lý event chạy khác nhau ra sao, step by step.

Angular Event Binding:

> 📄 **Code ví dụ:** [`examples/07-flow-cua-event-processing.sh`](examples/07-flow-cua-event-processing.sh)

Native addEventListener:

> 📄 **Code ví dụ:** [`examples/08-flow-cua-event-processing.sh`](examples/08-flow-cua-event-processing.sh)