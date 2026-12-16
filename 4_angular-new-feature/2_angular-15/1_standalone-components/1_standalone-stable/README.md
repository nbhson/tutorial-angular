# Standalone APIs Stable (Angular 15)

> Standalone APIs officially stable - không còn developer preview. Đủ tự tin dùng production.

Ví von: nếu v14 standalone là "thời tập sự chạy thử", thì v15 là lúc nhận bằng lái chính thức — đầy đủ tính năng, đủ tự tin chạy đường đua production.

## Tổng quan

Mục này chốt lại ý nghĩa của cột mốc "stable". Đọc để hiểu vì sao đây là tín hiệu an toàn để đưa standalone vào app thật.

Standalone Components giới thiệu ở Angular 14 nay đã stable trong Angular 15. Đủ tự tin để dùng production và tích hợp với toàn bộ hệ sinh thái Angular.

> **Tóm gọn 1 câu:** Standalone từ "chạy thử" đã lên "chính thức": dùng production được, hòa nhập tốt với toàn bộ hệ sinh thái Angular.

## Bootstrap Application

Mục này nói về cách khởi động app standalone — bootstrap thẳng component gốc, không cần AppModule trung gian.

> 📄 **Code ví dụ:** [`examples/01-bootstrap-application.ts`](examples/01-bootstrap-application.ts)

## Router với Standalone

Mục này ghép standalone với router — hai mảnh ghép giờ ăn khớp trơn tru.

> 📄 **Code ví dụ:** [`examples/02-router-voi-standalone.ts`](examples/02-router-voi-standalone.ts)

## Router Configuration

Mục này nói về các tinh chỉnh route config mới của v15: đặt title ngay trong route và auto-unwrap default export khi lazy-load.

> `title` trong route là feature mới của v15 (trước phải tự viết `TitleStrategy`).
> Router v15 còn tự unwrap `default export` khi lazy-load: `.then(m => m.default ?? m.X)`.

> 📄 **Code ví dụ:** [`examples/03-router-configuration.ts`](examples/03-router-configuration.ts)

## Lazy Loading với `loadComponent`

Mục này nói về lazy loading "theo từng component" — thay vì kéo cả module, chỉ tải đúng component khi cần, giống gọi món lẻ thay vì gọi nguyên bàn tiệc.

> 📄 **Code ví dụ:** [`examples/04-lazy-loading-voi-loadcomponent.ts`](examples/04-lazy-loading-voi-loadcomponent.ts)

## Integration với HttpClient

Mục này cho thấy cách thay thế `HttpClientModule` bằng API mới tree-shakable — giúp bundle mỏng đi.

> `provideHttpClient()` là API mới của v15 (thay `HttpClientModule`), tree-shakable.
> Test dùng `provideHttpClientTesting()` + `provideLocationMocks()`.

> 📄 **Code ví dụ:** [`examples/05-integration-voi-httpclient.ts`](examples/05-integration-voi-httpclient.ts)

## Flow Diagram

Sơ đồ dưới đây đối chiếu standalone giữa v14 và v15 — cùng một đường đi nhưng v15 thêm các mảnh provide tree-shakable và cờ "production ready".

```
Angular 14 (Experimental):
  bootstrapApplication() → standalone component → ⚠️ Experimental

Angular 15 (Stable):
  bootstrapApplication() → standalone component → ✅ Production ready
  + provideRouter() → tree-shakable (-11% router bundle)
  + provideHttpClient() → tree-shakable
  + loadComponent() → lazy loading components
```

## So sánh Bundle Size

Mục này định lượng lợi ích: bundle nhỏ hơn bao nhiêu khi dùng provide tree-shakable.

> 📄 **Code ví dụ:** [`examples/06-so-sanh-bundle-size.ts`](examples/06-so-sanh-bundle-size.ts)

## Best Practices

Mục này là "quy tắc an toàn" khi đưa standalone vào production.

1. **Dùng `provideRouter()`** – Tree-shakable, smaller bundle
2. **`loadComponent()` cho lazy loading** – Thay vì loadChildren modules
3. **Mix với legacy modules** – Có thể import standalone vào NgModule
4. **Test tất cả integration** – Router, HTTP, Elements đều hoạt động

> **Tóm gọn 1 câu:** v15 cho standalone "bằng lái production": provideRouter/provideHttpClient tree-shakable giúp bundle mỏng, `loadComponent` lazy load đúng phần cần.

---

**Summary**: Standalone APIs officially stable trong Angular 15. `provideRouter()` và `provideHttpClient()` tree-shakable giúp giảm bundle size. Đủ tự tin để migrate production applications.