# 5. HttpClient Provided by Default (Angular 21)

## HttpClient mặc định là gì?

Mục này chốt thay đổi: từ v21, `HttpClient` được "gói sẵn trong hộp quà" khi tạo app — không cần tự khai báo `provideHttpClient()` nữa.

Commit gốc trong changelog v21.0.0: **"Provide http services in root" (#56212)** — các service của `@angular/common/http` (gồm `HttpClient`, backend...) nay được đăng ký sẵn ở **root injector** với cấu hình mặc định. Vì vậy:

- `app.config.ts` của app v21 chỉ còn `provideRouter(routes)` — dòng `provideHttpClient()` chuyển thành chú thích "KHÔNG cần nữa".

> 📄 **Code ví dụ:** [`examples/05-full-example-service-khong-can-provide.ts`](examples/05-full-example-service-khong-can-provide.ts)

Vẫn inject và dùng `HttpClient` y như cũ. `provideHttpClient()` không bị xóa — nó thu hẹp vai trò thành **API customise** (interceptors, fetch backend, options cấu hình).

> **Tóm gọn 1 câu:** Từ v21, HttpClient đi kèm sẵn như wifi miễn phí trong khách sạn — bạn vẫn "lắp wifi riêng" bằng `provideHttpClient()` khi cần tùy biến, còn mặc định thì khỏi.

## Vấn đề giải quyết

Mục này giải thích bối cảnh: trước đây mỗi project mới đều phải thêm thủ công một dòng gần như ai cũng cần.

Trước Angular 21, quên `provideHttpClient()` là bug kinh điển của người mới — app chạy, gọi HTTP, nhận NullInjectorError:

> 📄 **Code ví dụ:** [`examples/01-tai-sao-thay-oi.ts`](examples/01-tai-sao-thay-oi.ts)

Vấn đề lặp ở mọi demo/docs: `provideHttpClient()` xuất hiện trong `appConfig` của hầu hết app chỉ để... bật HttpClient, dù 90% không customise gì. Angular 21 chuyển cái "bật mặc định" đó vào framework.

> **Tóm gọn 1 câu:** Một dòng khai báo mà ai cũng phải viết giống nhau — v21 hợp nhất nó vào framework để dev đỡ một bước tự bắn vào chân.

## Cú pháp

Mục này đối chiếu trực tiếp hai thế hệ cấu hình từ demo của folder.

### Trước Angular 21 — phải provide tường minh

> 📄 **Code ví dụ:** [`examples/02-truoc-angular-21.ts`](examples/02-truoc-angular-21.ts)

- `appConfig.providers` ≤ v20 bắt buộc chứa `provideHttpClient()` — đứng cạnh `provideRouter(routes)` và `provideAnimations()`.

### Sau Angular 21 — bỏ dòng đó đi

> 📄 **Code ví dụ:** [`examples/03-sau-angular-21.ts`](examples/03-sau-angular-21.ts)
> 📄 **Code ví dụ:** [`examples/05-full-example-service-khong-can-provide.ts`](examples/05-full-example-service-khong-can-provide.ts)

### Service dùng HttpClient — không đổi gì cả

> 📄 **Code ví dụ:** [`examples/04-full-example-service-khong-can-provide.ts`](examples/04-full-example-service-khong-can-provide.ts)

- `DataService` vẫn `@Injectable({ providedIn: 'root' })`, vẫn `inject(HttpClient)` và `get<User[]>('/api/users')` — không đổi một dòng nào so với trước v21 (file example còn thêm case `createUser`).

### Khi nào vẫn cần `provideHttpClient()`?

Khi bạn **tùy biến** hành vi HTTP — interceptors và options:

- `provideHttpClient(withInterceptors([authInterceptor, loggingInterceptor]))`; các lựa chọn khác mở comment trong example: `withFetch()` (chọn FetchBackend — v21 chưa phải default, thành default ở v22) và `withInterceptorsFromDi()` (interceptor class style).

> 📄 **Code ví dụ:** [`examples/06-provide-httpclient-khi-customise.ts`](examples/06-provide-httpclient-khi-customise.ts)

> **Tóm gọn 1 câu:** App không customise HTTP: quên `provideHttpClient()` đi; app có interceptors/options riêng: khai báo như cũ, và khai báo đó giờ mang nghĩa "tùy biến" chứ không còn "bật".

## Cách hoạt động chi tiết

Mục này mô tả luồng DI resolve `HttpClient` trước và sau v21 — ai cung cấp token, state thay đổi ra sao.

- Luồng cũ (≤ v20): injector đi từ component/module lên root, root chỉ có provider nếu appConfig gọi `provideHttpClient()` — chưa provide thì `NullInjectorError`. Luồng v21: root injector tự đăng ký providers mặc định (#56212), inject là nhận `HttpClient` với `HttpXhrBackend` + pipeline "trần"; nếu app vẫn khai `provideHttpClient(...)` thì provider tường minh đè mặc định kèm interceptors/options đã cấu hình.

> 📄 **Sơ đồ:** [`examples/07-luong-di-resolve-httpclient.txt`](examples/07-luong-di-resolve-httpclient.txt)

Điểm tương thích: code cũ còn nguyên `provideHttpClient()` **vẫn chạy đúng** — không migration nào bắt buộc; nó chỉ thành "thừa" với app không customise.

> **Tóm gọn 1 câu:** Token `HttpClient` giờ có sẵn ở root injector — inject là có; `provideHttpClient()` trở thành lớp "đè lên mặc định" khi bạn muốn thêm interceptors hoặc đổi backend.

## So sánh với các API provide khác

| Provider | Trước v21 | Từ v21 |
|---|---|---|
| `provideHttpClient()` | Bắt buộc khai báo mới dùng được HTTP | Mặc định có sẵn — chỉ khai khi customise |
| `provideAnimations()` | Bắt buộc nếu dùng animation | Vẫn phải khai (không đổi) |
| `provideRouter(routes)` | Bắt buộc nếu dùng Router | Vẫn phải khai (routes là data riêng của bạn) |
| `provideZonelessChangeDetection()` | Khai để bật zoneless | Không cần — app mới zoneless mặc định (folder `2_zoneless-default`) |

> **Cách đọc bảng này:** cột v21 cho thấy HttpClient nhập hội "mặc định thông minh" cùng zoneless — trong khi router/animations vẫn là lựa chọn cấu hình tường minh vì chúng mang dữ liệu/decision của app.

> **Tóm gọn 1 câu:** v21 "auto-wired" hai thứ ai cũng dùng (HTTP + zoneless CD); router/animations vẫn tay lái vì không ai đoán thay bạn được.

## Khi nào dùng gì?

**Bỏ `provideHttpClient()` khi:**

- App/service chỉ gọi HTTP thô, không interceptor, không đổi backend
- Scaffold project mới — để `appConfig` tối giản

**Giữ/khai báo `provideHttpClient()` khi:**

- Có interceptors (bắt buộc: interceptor mặc định không "tự nhiên có")
- Muốn bật `withFetch()`, cấu hình XSRF, `withRequestsMadeViaParent()`...
- **Unit test với `HttpTestingController`:** TestBed cần `provideHttpClientTesting()` — và theo thông lệ an toàn thì khai kèm `provideHttpClient()` trong `TestBed.configureTestingModule` (xem [`../10_vitest-default/examples/05-test-file-voi-vitest.ts`](../2_performance-defaults/10_vitest-default/examples/05-test-file-voi-vitest.ts))

> **Tóm gọn 1 câu:** Quy tắc một câu: "không tùy biến thì xóa khai báo, có tùy biến (hoặc test HTTP) thì giữ".

## Lưu ý khi dùng (pitfalls + version note)

1. **Version note:** thay đổi nằm trong v21.0.0 (feat `Provide http services in root` — #56212), release 19/11/2025.
2. **Interceptor DI-class cũ:** app dùng `HTTP_INTERCEPTORS` (class-based) từng cần `provideHttpClient(withInterceptorsFromDi())` — logic này **không đổi** ở v21; đừng xóa cả dòng provide rồi thắc mắc sao interceptor chết.
3. **FetchBackend chưa mặc định ở v21:** `withFetch()` đã có nhưng XHR vẫn là backend mặc định — **v22 mới đảo mặc định** (xem `9_angular-22`); điều này ảnh hưởng trực tiếp tới `responseType` (folder `9_http-response-type`).
4. **Gói RxJS tương thích không đổi:** v21 vẫn `^6.5.3 || ^7.4.0` ([angular.dev/reference/versions](https://angular.dev/reference/versions)).

> **Tóm gọn 1 câu:** Xóa `provideHttpClient()` thì an toàn nhất khi app "trần"; đụng interceptor/backend/testing thì nhớ giữ, và đừng nhầm v21 với v22 về fetch mặc định.

## Reference

- [Announcing Angular v21 — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
- [Release notes 21.0.0 — GitHub](https://github.com/angular/angular/releases/tag/21.0.0)
- [PR #56212 — Provide http services in root](https://github.com/angular/angular/pull/56212)
- [HttpClient — Making requests — angular.dev](https://angular.dev/guide/http/making-requests)
- [provideHttpClient API — angular.dev](https://angular.dev/api/common/http/provideHttpClient)
- [Angular 21 – what's new — angular.love](https://angular.love/angular-21-whats-new)
