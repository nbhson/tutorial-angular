# HttpClient: FetchBackend Thành Default (v22)

## Tổng quan

Mục này nói về việc "động cơ" của HttpClient được thay ở v22. Đọc để biết vì sao một số code cũ báo deprecated và cách giữ upload progress.

v22 đổi default `HttpBackend` từ `HttpXhrBackend` sang `FetchBackend`. `withFetch()` nay deprecated (xóa an toàn). Ví von: xe HttpClient đổi từ động cơ cũ (XHR) sang động cơ fetch — bền hơn, tiết kiệm hơn, nhưng có vài "phụ kiện" (upload progress) cần lắp lại đúng chỗ.

## Điểm chính

Mục này tóm tắt 3 điều cần nhớ. Đọc để biết làm gì (hoặc không cần làm gì) sau khi upgrade.

- Mặc định mới: `provideHttpClient()` đã dùng Fetch, không cần `withFetch()`.
- Fetch **không hỗ trợ upload progress** → muốn giữ thì dùng `provideHttpClient(withXhr())`.
- `reportProgress` deprecated, tách thành `reportUploadProgress` / `reportDownloadProgress`.

> **Tóm gọn 1 câu:** Fetch giờ là mặc định — xóa `withFetch()` cho gọn, còn cần upload progress thì giữ `withXhr()` và đổi sang option progress mới.

## Ví dụ Code
> 📄 **Code ví dụ:** [`examples/01-vi-du-code.ts`](examples/01-vi-du-code.ts)

> 📄 **Code ví dụ:** [`examples/02-vi-du-code.ts`](examples/02-vi-du-code.ts)

## Tham khảo
- [Angular v22 changelog](https://github.com/angular/angular/releases/tag/v22.0.0)
