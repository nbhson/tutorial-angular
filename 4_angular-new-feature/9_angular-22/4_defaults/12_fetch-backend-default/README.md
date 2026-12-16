# HttpClient: FetchBackend Thành Default (v22)

## Mục này là gì?

Mục này nói về việc "động cơ" của `HttpClient` bị thay âm thầm ở v22. Đọc để biết vì sao một số code cũ báo deprecated và làm gì nếu app bạn cần upload progress.

V22 đổi default `HttpBackend` từ `HttpXhrBackend` (XMLHttpRequest) sang `FetchBackend` (`fetch` API) — dòng changelog: `Use FetchBackend as default for the HttpBackend implementation`. Bạn không phải sửa gì để có nó; đổi lại `withFetch()` thành **deprecated** (xóa an toàn vì đã là mặc định) và `reportProgress` tách đôi. Ví von: xe HttpClient đổi từ động cơ cũ (XHR) sang động cơ fetch — hiện đại hơn, nhưng có vài "phụ kiện" (upload progress) cần lắp lại đúng chỗ.

> **Tóm gọn 1 câu:** `provideHttpClient()` giờ chạy trên fetch — mã gọi `withFetch()` chỉ còn là chữ thừa, và upload progress là nạn nhân duy nhất cần xử lý.

## Vấn đề giải quyết

Mục này giải thích vì sao Angular bỏ XHR làm mặc định.

| Tiêu chí | XHR (default cũ) | Fetch (default từ v22) |
|---|---|---|
| Nền tảng API | Cũ, đặc thù trình duyệt | API chuẩn, có cả trong Node/Deno/workers — hợp SSR |
| Streaming body | Không | Đọc từng phần response được |
| Interop với code thường | Phải cầu nối | HttpClient và `fetch` cùng một mô hình request |
| Upload progress | ✅ hỗ trợ | ❌ fetch không hỗ trợ (chính thức) |

> **Cách đọc bảng này:** dòng cuối là ngoại lệ duy nhất (❌ upload progress) — đó chính là lý do `withXhr()` sống sót.

Fetch là hướng tương lai của web; XHR càng về càng là gánh (docs còn ghi: XHR trên server deprecated, dự kiến gỡ ở v23 vì thư viện xhr2 xử lý redirect không an toàn).

> **Tóm gọn 1 câu:** Angular chọn fetch vì SSR/standard/streaming — cái giá duy nhất là mất upload progress, và họ để cửa `withXhr()` cho ai cần nó.

## Cú pháp

Mục này trích code thật từ `examples/` của demo.

### Mặc định mới vs giữ hành vi cũ

> 📄 **Code ví dụ:** [`examples/01-vi-du-code.ts`](examples/01-vi-du-code.ts)

- v22: `provideHttpClient()` đã chạy fetch — không cần viết gì; cần upload progress thì giữ hành vi cũ bằng `provideHttpClient(withXhr())`.

### Progress reporting — option mới thay `reportProgress`

> 📄 **Code ví dụ:** [`examples/02-vi-du-code.ts`](examples/02-vi-du-code.ts)

- Tách progress theo hướng: `reportUploadProgress: true` cho POST/upload, `reportDownloadProgress: true` cho GET/file.

`reportProgress` deprecated vì fetch chỉ gửi **download** progress; hai option mới nói rõ loại progress bạn cần.

> **Tóm gọn 1 câu:** Không cần viết gì để dùng fetch; cần upload progress thì `provideHttpClient(withXhr())` + đổi `reportProgress` thành `reportUploadProgress`.

## Flow hoạt động từng bước

Mục này mô tả điều Angular làm khi app của bạn gọi HTTP sau upgrade.

- Hai nhánh: app cũ nâng lên v22 thì migration `http-xhr-backend` tự thêm `withXhr()` giữ hành vi XHR, bạn xóa `withFetch()` và soát `reportProgress` trên POST/upload (đổi sang `reportDownloadProgress` hoặc về `withXhr()` nếu thật sự cần % upload); app mới viết từ đầu thì `provideHttpClient()` cho mọi request đi qua fetch, interceptor tín hiệu không đổi, cần upload % thì chủ động `withXhr()`.

> 📄 **Kịch bản:** [`examples/03-kich-ban-hanh-xu-sau-upgrade.txt`](examples/03-kich-ban-hanh-xu-sau-upgrade.txt)

> **Tóm gọn 1 câu:** ng update mặc định giữ app cũ ở chế độ an toàn (thêm withXhr nếu đang dùng XHR); bạn chọn ai chạy fetch — mặc định — và ai cần upload progress thì ở lại XHR.

## Khi nào cần gì?

Mục này chốt hành động sau upgrade. Đọc rồi chọn nhánh đúng cho app của bạn.

**Không cần làm gì:** app không quan tâm upload progress, chỉ GET/POST JSON — fetch mặc định chạy thế XHR tốt.

**Cần `withXhr()` nếu:**
- Hiển thị % tiến trình khi **upload** (fetch không làm được — docs ghi rõ)
- Một legacy interceptor giả lập XHR-specific behavior

**Cẩn trọng:**
- `withXhr()` **không dùng được trong SSR** (docs: XHR trên server deprecated, dự kiến gỡ ở v23)
- Interceptor đọc event tiến trình: phân biệt upload/download theo option mới

> **Tóm gọn 1 câu:** Mặc định mới phục vụ đa số; thiểu số cần upload % thì giữ XHR có ý thức — và tuyệt đối không XHR trong SSR.

## Lưu ý khi dùng (pitfalls)

1. **Xóa `withFetch()`** — deprecated với ghi chú "not required anymore"; giữ không sao nhưng là debt.
2. **`reportProgress` deprecated** → đổi sang `reportUploadProgress` / `reportDownloadProgress`; trên fetch, upload progress sẽ im lặng không bắn.
3. **JSONP bị deprecated từ v22.1** (`HttpClient.jsonp`, `HttpClientJsonpModule`) — nếu còn API JSONP, đây là hồi chuông đếm ngược.
4. **Phiên bản minor 22.1 còn sửa hàng xóm của backend**: `enable xsrf for root-provided HttpClient`, options cache cho credentialed requests — đọc release notes khi bật `withCredentials`.
5. **Breaking thật sự nằm ở hành vi mặc định**, không phải cú pháp: mọi test/interceptor từng giả định XHR cần chạy lại.

> **Tóm gọn 1 câu:** Ba việc sau upgrade: xóa withFetch, đổi reportProgress, soát lại giả định XHR — và biết đường lùi bằng withXhr() khi cần upload %.

## Reference

- [Angular v22.0.0 changelog — Use FetchBackend as default](https://github.com/angular/angular/releases/tag/v22.0.0)
- [withXhr API](https://angular.dev/api/common/http/withXhr) · [FetchBackend](https://angular.dev/api/common/http/FetchBackend)
- [HTTP client guide](https://angular.dev/guide/http)
- [Angular v22 Release — angular.dev/events/v22](https://angular.dev/events/v22)
