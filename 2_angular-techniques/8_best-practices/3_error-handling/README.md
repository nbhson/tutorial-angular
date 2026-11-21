# Unhandled Errors in Angular

> Nguồn: https://angular.dev/best-practices/error-handling

## Tổng quan
Từ v16+, `ErrorHandler` + `provideBrowserGlobalErrorListeners` (stable v20) là đường chuẩn hứng lỗi chưa xử lý, thay `window.onerror` rời rạc. Ví von: thay vì đi bắt từng con muỗi (`window.onerror` ở chỗ này, try/catch chỗ kia), bạn lắp một cái "màn hình chung" cho cả nhà — mọi lỗi lọt qua đâu cũng rơi vào một chỗ duy nhất để xử lý.

> **Tóm gọn 1 câu:** Dùng `ErrorHandler` làm điểm hứng lỗi tập trung của cả app, và bật `provideBrowserGlobalErrorListeners` để không bỏ sót lỗi async.

## Điểm chính
- Global: `ClassProvider ErrorHandler` custom → log lên server + toast cho user.
- Zoneless (default v21): bắt buộc `provideBrowserGlobalErrorListeners()` để không mất lỗi async.
- HTTP: `HttpInterceptor`/`catchError` cho lỗi API; `resource`/`httpResource` expose `error()` signal.

> **Tóm gọn 1 câu:** Ba tầng hứng lỗi: global handler cho mọi lỗi lọt lưới, error listener bắt buộc khi zoneless, và interceptor/catchError cho lỗi HTTP.

## Ví dụ Code
> 📄 **Code ví dụ:** [`examples/01-vi-du-code.ts`](examples/01-vi-du-code.ts)

> 📄 **Code ví dụ:** [`examples/02-vi-du-code.ts`](examples/02-vi-du-code.ts)

## Tham khảo
- [Unhandled errors in Angular](https://angular.dev/best-practices/error-handling)
