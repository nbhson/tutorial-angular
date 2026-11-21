# Router: Navigation API + withComponentInputBinding Options (v22)

## Tổng quan

Mục này nói về hai option tinh chỉnh mới cho `withComponentInputBinding()`. Đọc để biết cách tắt bind queryParams và xử lý input "lạc lõng" trong router data.

`withComponentInputBinding()` nhận thêm `options`: `{ queryParams, unmatchedInputBehavior }`. Ví von: trước đây binding là công tắc chỉ có bật/tắt, giờ thêm hai núm vặn tinh chỉnh cho từng trường hợp.

## Điểm chính

Mục này giải nghĩa từng option một dòng. Đọc để biết khi nào cần vặn núm nào.

- `queryParams: false`: tắt bind queryParams khi tự quản lý query riêng.
- `unmatchedInputBehavior: 'undefinedIfStale'`: tránh set `undefined` cho inputs chưa từng có trong router data.

> **Tóm gọn 1 câu:** Hai option mới giúp bạn tự chủ hơn với input binding: tắt queryParams khi tự lo, và đừng "bẩn tay" set `undefined` cho input chưa từng tồn tại.

## Ví dụ Code
> 📄 **Code ví dụ:** [`examples/01-vi-du-code.ts`](examples/01-vi-du-code.ts)

## Tham khảo
- [Angular v22 changelog](https://github.com/angular/angular/releases/tag/v22.0.0)
- `4_angular-new-feature/9_angular-22/6_router-params-inheritance/`
