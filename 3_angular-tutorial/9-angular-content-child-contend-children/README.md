# Day 9: Content Child & Content Children

Ngày này nói về cách component "ngó" vào bên trong content mà cha chiếu vào nó (content projection) — qua `ContentChild` và `ContentChildren`. Đọc để biết cách truy cập phần tử nằm giữa cặp thẻ component của mình.

- `ContentChild` là một decorator trong Angular được sử dụng để truy cập vào một phần tử con của một `directive` hoặc `component` thông qua content projection.

Ví von cho dễ hình dung: nếu `@ViewChild` là bạn soi vào "kệ đồ" trong template của chính mình, thì `@ContentChild` là bạn soi vào "hàng khách gửi" — đồ mà component cha đặt vào giữa cặp thẻ của bạn. Khi cần nhiều món cùng lúc, dùng `ContentChildren` (số nhiều) để lấy cả bộ sưu tập.


# Nhúng một phần content vào một component

## ng-content directive:

## Sử dụng selector:

# Nhúng nhiều phần content vào một component

> **Tóm gọn 1 câu:** `ContentChild`/`ContentChildren` cho phép component truy cập đúng phần tử nằm trong content được chiếu vào — một món dùng `ContentChild`, cả bộ dùng `ContentChildren`.
