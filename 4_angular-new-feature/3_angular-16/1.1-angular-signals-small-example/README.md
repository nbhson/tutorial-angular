# Signals Small Example (Angular 16)

> Ví dụ thực tế về cách sử dụng Signals trong Angular 16 - Writable Signals, Computed, Effects.

## Signals là gì?

> `Signals` là lớp bao bọc xung quanh một giá trị có thể thông báo cho người dùng quan tâm khi giá trị đó thay đổi.

Hãy hình dung signal như một cái chuông gắn trên giá trị: ai "đăng ký nghe chuông" (template, computed, effect) sẽ được báo ngay khi giá trị thay đổi — không cần ai rung chuông tay.

> Ghi chú: lệnh `ng generate environments` không liên quan đến Signals (dùng để tạo file `environment.ts`), đã được bỏ khỏi doc này để tránh lạc chủ đề. Nếu muốn migrate project sang standalone thì dùng `ng generate @angular/core:standalone`.

> **Tóm gọn 1 câu:** Signal là "hộp giá trị có chuông" — đổi giá trị trong hộp, mọi nơi đang nghe đều tự biết.

## Writable Signals

Mục này nói về loại signal cơ bản nhất: signal mà bạn đọc và ghi được trực tiếp — như một cuốn sổ tay bạn tự cầm bút ghi.

> 📄 **Code ví dụ:** [`examples/01-writable-signals.ts`](examples/01-writable-signals.ts)

### Cách thay đổi giá trị

> 📄 **Code ví dụ:** [`examples/02-cach-thay-oi-gia-tri.ts`](examples/02-cach-thay-oi-gia-tri.ts)

> **Tóm gọn 1 câu:** Writable signal là sổ tay tự ghi: `set` ghi đè cả trang, `update` sửa dựa trên giá trị đang có.

## Computed Signals

Mục này nói về signal "tự động cập nhật theo signal khác" — như bảng tính Excel: ô tổng tự đổi khi bạn sửa ô thành phần.

Khi signal thay đổi, computed variable tự động cập nhật theo:

> 📄 **Code ví dụ:** [`examples/03-computed-signals.ts`](examples/03-computed-signals.ts)

> `signal()` trả về `WritableSignal` (đọc + ghi bằng `set`/`update`/`asReadonly`), còn `computed()` trả về `Signal` chỉ đọc (không có `set`/`update`). Muốn chia sẻ state ra ngoài mà không cho ghi trực tiếp thì dùng `mySignal.asReadonly()`.

> **Tóm gọn 1 câu:** Computed giống ô công thức trong Excel — phụ thuộc đổi là kết quả tự tính lại, và bạn không được ghi tay đè lên.

Nguồn official:
- https://angular.dev/guide/signals
- https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d

## Effects

Mục này nói về "hành động chạy theo signal" — signal đổi thì effect tự chạy lại, giống đèn tự bật khi bạn mở cửa.

Effect theo dõi signal và tự động chạy lại khi signal thay đổi:

> 📄 **Code ví dụ:** [`examples/04-effects.ts`](examples/04-effects.ts)

> **Tóm gọn 1 câu:** Effect là "công việc chạy kèm signal" — signal đổi là nó tự chạy lại, khỏi phải gọi tay.

## Signals & OnPush Change Detection

Mục này nói về lý do Signals đáng học: so sánh cách OnPush component re-render khi có và khi không có Signals.

### Without Signals (cũ)

> 📄 **Code ví dụ:** [`examples/05-without-signals-cu.ts`](examples/05-without-signals-cu.ts)

### With Signals (mới)

> 📄 **Code ví dụ:** [`examples/06-with-signals-moi.ts`](examples/06-with-signals-moi.ts)

**Kết luận:** Với Signals + OnPush, không cần `ChangeDetectorRef.markForCheck()` nữa. Angular tự động biết khi nào cần re-render.

> **Tóm gọn 1 câu:** Có Signals thì khỏi vẫy tay gọi `markForCheck()` — Angular tự biết lúc nào cần vẽ lại.

## Reference

- https://angular.dev/guide/signals
- https://angular.dev/guide/rxjs-interop
- https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d

---

**Summary**: Signals giúp loại bỏ boilerplate `markForCheck()` trong OnPush components. Kết hợp với computed và effect, Signals tạo nên reactive data flow đơn giản và hiệu quả hơn RxJS cho UI state.