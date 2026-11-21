# Day 11: HTTP Client — fetch data & resource API

## Muc tieu

- Su dung `HttpClient` (tu `@angular/common/http`) de goi API.
- Cau hinh `provideHttpClient` trong `app.config.ts`.
- Xu ly response: typed response, error handling, loading state.
- Su dung `resource()` / `httpResource()` (Angular v19+) thay cho HttpClient trong mot so truong hop.
- Interceptors: them header, retry logic.
- So sanh voi React (TanStack Query / fetch thuan tuy).

## Khoi niem coi loi

Mục này nói về cách app Angular "ra ngoài lấy đồ" từ server. Đọc để biết công cụ nào gọi API và chuẩn bị gì trước khi gọi.

### HttpClient

`HttpClient` la mot service cua Angular cho phep goi HTTP request. No ho tro typed response, interceptor, request cancellation. Ví von: `HttpClient` giống như "người đưa thư chuyên nghiệp" — bạn đưa địa chỉ và yêu cầu, nó đi lấy dữ liệu về đúng dạng bạn muốn, và còn biết "hủy chuyến" khi bạn không cần nữa.

> 📄 **Code ví dụ:** [`examples/01-httpclient.ts`](examples/01-httpclient.ts)

> 📄 **Code ví dụ:** [`examples/02-httpclient.ts`](examples/02-httpclient.ts)

> **Tóm gọn 1 câu:** `HttpClient` là dịch vụ gọi API chính thức của Angular: có kiểu dữ liệu rõ ràng, có interceptor, và hủy được request.

## Vi du chi tiet

Mục này là 4 ví dụ tăng dần độ khó: gọi API xử lý loading/error, dùng `resource()` mới, `httpResource()` cho GET, và interceptor gắn header + retry.

### 1. Component goi API, xu ly loading/error

> 📄 **Code ví dụ:** [`examples/03-1-component-goi-api-xu-ly-loading-error.ts`](examples/03-1-component-goi-api-xu-ly-loading-error.ts)

### 2. resource() — API moi cho signals (v19+)

Ngoai cach su dung Observable, con co the dung cach moi — async pipe voi Observable (tu dong subscribe/unsubscribe):

> 📄 **Code ví dụ:** [`examples/04-2-resource-api-moi-cho-signals-v19.ts`](examples/04-2-resource-api-moi-cho-signals-v19.ts)

Con `resource()` la API moi giup tai du lieu async va luu vao signal, ho tro status (idle / loading / resolved / error) san co. Ví von: nó như một "tủ đồ tự điền" — bạn khai báo cần món gì, nó tự đi lấy và báo trạng thái (đang lấy, lấy xong, lấy hỏng) qua signal.

> 📄 **Code ví dụ:** [`examples/05-2-resource-api-moi-cho-signals-v19.ts`](examples/05-2-resource-api-moi-cho-signals-v19.ts)

> **Tóm gọn 1 câu:** `resource()` / `httpResource()` (v19+) gói việc gọi API vào signal kèm sẵn status và error, hợp với app viết signals thay vì Observable.

### 3. httpResource() — shortcut cho GET request (v22)

> 📄 **Code ví dụ:** [`examples/06-3-httpresource-shortcut-cho-get-request-v22.ts`](examples/06-3-httpresource-shortcut-cho-get-request-v22.ts)

### 4. Interceptor — them Authorization header + retry

> 📄 **Code ví dụ:** [`examples/07-4-interceptor-them-authorization-header-retry.ts`](examples/07-4-interceptor-them-authorization-header-retry.ts)

## So sanh Angular vs React

| Khai niem | Angular | React |
|---|---|---|
| Goi API | `HttpClient` (service inject) | `fetch()` / axios |
| Typed response | `http.get<User[]>()` | `fetch().then(r => r.json()) as Promise<User[]>` |
| Cancellation | RxJS `unsubscribe` / `takeUntilDestroyed` | `AbortController` |
| Loading/error state | `signal` hoac `resource().status()` | `useState` manual / TanStack Query |
| Cache + revalidate | Interceptor + service | TanStack Query / SWR |
| Interceptor | `HttpInterceptorFn` | axios interceptor / fetch wrapper |

> **Cách đọc bảng này:** mỗi dòng là một nhu cầu khi gọi API (typed response, hủy request, cache...); so ngang để thấy Angular có sẵn gì và React đáp ứng bằng công cụ nào.

**React voi TanStack Query**:

> 📄 **Code ví dụ:** [`examples/08-so-sanh-angular-vs-react.tsx`](examples/08-so-sanh-angular-vs-react.tsx)

`resource()` cua Angular gan y tuong voi TanStack Query: dung key de identify query, ho tro reload, status, error. Diem khac biet la `resource()` dua tren signal nen ket hop tu nhien voi change detection cua Angular.

> **Tóm gọn 1 câu:** Angular có sẵn `HttpClient` + interceptor như một bộ tầng tầng lớp lớp, còn React ghép fetch/TanStack Query từ bên ngoài — `resource()` mới đưa Angular lại gần tư duy "query" của React.

## Loi thuong gap

### 1. Khong unsubscribe khi component destroy (dung Observable)

Neu ban subscribe Observable cua `HttpClient` trong component ma khong quan ly unsubscribe, request van tiep tuc chay va co the set state sau khi component da destroy.

> 📄 **Code ví dụ:** [`examples/09-1-khong-unsubscribe-khi-component-destroy-dung-observable.ts`](examples/09-1-khong-unsubscribe-khi-component-destroy-dung-observable.ts)

### 2. `HttpClient` khong duoc provide

Loi thuong gap: `NullInjectorError: No provider for HttpClient!`. Nguyen nhan: chua goi `provideHttpClient()` trong `app.config.ts`.

> 📄 **Code ví dụ:** [`examples/10-2-httpclient-khong-duoc-provide.ts`](examples/10-2-httpclient-khong-duoc-provide.ts)

### 3. SSR: dung absolute URL

Khi chay SSR, request tu server khong co origin, nen URL tuong doi `/api/users` se bao loi. Can dung absolute URL hoac tu them `baseUrl` trong interceptor.

### 4. Error chi la `err.error` trong server response

Khi server tra ve 4xx/5xx, `HttpClient` throw `HttpErrorResponse`. Response body nam trong `err.error`, khong phai `err` truc tiep.

> 📄 **Code ví dụ:** [`examples/11-4-error-chi-la-err-error-trong-server.ts`](examples/11-4-error-chi-la-err-error-trong-server.ts)

### 5. Quen voi CORS

Khi goi API o domain khac trong dev, can cau hinh CORS o server hoac dung proxy:

> 📄 **Code ví dụ:** [`examples/12-5-quen-voi-cors.json`](examples/12-5-quen-voi-cors.json)

> **Tóm gọn 1 câu:** Hầu hết lỗi HTTP Client đến từ 4 chỗ: quên unsubscribe, quên `provideHttpClient()`, URL tương đối khi SSR, và đọc nhầm `err.error` — giữ mấy điểm này là an toàn.

## Best practices

1. **Tap trung API call vao service** (khong goi HTTP truc tiep trong component) de de test va reuse.
2. **Dung `resource()` / `httpResource()` cho app moi (v19+)** thay vi Observable, nhat la khi chi can GET va hien thi.
3. **Dung interceptor cho logic chung**: auth header, error handling, loading indicator.
4. **Typed response**: luon khai bao interface cho response de TypeScript giup bat loi.
5. **Dung `withFetch()`** (v21+ mac dinh): fetch backend ho tro SSR tot hon va nho hon XHR.

> **Tóm gọn 1 câu:** Gom API call vào service, ưu tiên `resource()` cho app mới, để interceptor lo việc chung, và luôn khai báo type cho response.

## Bai tap

1. **Bai 1**: Xay dung component danh sach bai viet voi JSONPlaceholder `/posts`. Co nut reload, hien thi loading va error. Dung ca 2 cach: HttpClient + signal, va `resource()`.

2. **Bai 2**: Them interceptor ghi log thoi gian moi request, va interceptor tu dong them header `X-Client: angular-tutorial`.

3. **Bai 3**: Xay dung form tao bai viet moi (POST /posts), thanh cong thi reset form va reload danh sach.

## Reference

- [HttpClient — Angular.dev](https://angular.dev/guide/http)
- [Interceptors](https://angular.dev/guide/http/interceptors)
- [resource() API](https://angular.dev/guide/signals/resource)
- [httpResource()](https://angular.dev/guide/http/http-resource)
- [Testing HTTP requests](https://angular.dev/guide/http/testing)
