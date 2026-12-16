# 9. HTTP Response Type — Debug CORS bằng `responseType` (Angular 21)

## Mục này về cái gì?

Mục này trả lời: `HttpResponse`/`HttpErrorResponse` được thêm field gì, và **điều kiện để field đó có giá trị**. Ví von: trước đây khi request chết, Angular đưa bạn tờ biên bản chỉ ghi "sự cố, không rõ loại"; v21 in thêm dòng "thuộc tính phản hồi: basic/cors/opaque/..." — nhưng máy in đó gắn ở trạm Fetch, ai đi trạm XHR (mặc định) thì biên bản vẫn trắng ô này.

Commit gốc trong changelog v21.0.0 (mục http): **"Add reponseType property to HttpResponse and HttpErrorResponse" (#63043)** (changelog typo "reponseType", field thật là `responseType`).

API: `HttpResponseBase` được thêm `responseType?: ResponseType` — `'basic' | 'cors' | 'opaque' | 'opaqueredirect' | 'error'`; chỉ có giá trị khi dùng Fetch backend (`withFetch()`), với XHR backend (mặc định ở v21) → `undefined`.

> 📄 **Code ví dụ:** [`examples/04-api-responsetype-trong-source.ts`](examples/04-api-responsetype-trong-source.ts) (trích shape thật trong `@angular/common/http`, kèm ghi chú chống nhầm lẫn)

Giá trị đúng 5 nhãn `ResponseType` của Fetch API — không phải kiểu body (`json`/`text`) như tên dễ nhầm.

> **Tóm gọn 1 câu:** v21 thêm `response.responseType` (`basic`/`cors`/`opaque`/`opaqueredirect`/`error`) để phân biệt "status 0 do đâu", nhưng **chỉ populate khi HttpClient chạy Fetch backend qua `withFetch()`** — XHR mặc định cho ra `undefined`.

## Vấn đề giải quyết

Mục này nêu "nỗi đau" CORS/status-0 mà demo của folder minh họa.

Request xuyên CORS chết thường về `status: 0` — và nguyên nhân thì có mấy loại khác hẳn nhau:

| Hiện tượng status 0 | Nguyên nhân thật |
|---|---|
| Browser block CORS | Server thiếu `Access-Control-Allow-Origin` |
| Opaque response (no-cors mode) | Chủ đích fetch chế độ hạn chế, không đọc được body |
| Redirect bị chặn | opaque-redirect |
| Mạng đứt / server sập | network error thuần |

Với XHR backend, bốn trường hợp này **thông tin giống hệt nhau** — dev đoán mò mất cả buổi:

- Trước v21: trong `error` handler chỉ đọc được `err.status` = 0 — opaque, network down hay CORS, không phân biệt được.

> 📄 **Code ví dụ:** [`examples/01-tai-sao-can-thay-oi.ts`](examples/01-tai-sao-can-thay-oi.ts)

Cùng lúc đó v21 cũng **deprecated `HttpResponseBase.statusText`** (#64176 — mục Deprecations duy nhất của v21.0.0): `statusText` vốn không đáng tin (rỗng khi CORS/network error, khác nhau giữa browser) — `responseType` là người kế thừa đúng việc "gắn nhãn cho loại phản hồi".

> **Tóm gọn 1 câu:** Field mới biến "status 0 + cầu nguyện" thành đọc được nguyên nhân phản hồi — đồng thời Angular đánh dấu `statusText` (công cụ đoán già cũ) là deprecated.

## Cú pháp

Mục này dùng code demo folder — debug CORS thật trong component.

### Có thêm một dòng đọc field

- Sau v21: thêm một dòng `console.log(err.responseType)` — đọc được `'opaque' | 'cors' | 'basic' | 'error'`, biết ngay do CORS.

> 📄 **Code ví dụ:** [`examples/02-tai-sao-can-thay-oi.ts`](examples/02-tai-sao-can-thay-oi.ts)

### Component chẩn đoán CORS hoàn chỉnh (demo)

> 📄 **Code ví dụ:** [`examples/03-component-debug-cors-bang-responsetype.ts`](examples/03-component-debug-cors-bang-responsetype.ts)

- `inject(HttpClient)` + `get('/api/users', { observe: 'response' })`: nhánh `next` log `res.responseType` ('basic' | 'cors' — response hợp lệ); nhánh `error` gặp `'opaque'`/`'opaqueredirect'` → set message CORS ("kiểm tra Access-Control-Allow-Origin ở server"), còn lại dùng `err.message`. File example còn kèm cả template `@if (loading())` / `@for (user of users())` / `@if (error())` hoàn chỉnh.

### Điều kiện tiên quyết — bật Fetch backend

- Thêm `provideHttpClient(withFetch())` vào `app.config.ts` — không có dòng này thì field luôn là `undefined`.

> 📄 **Code ví dụ:** [`examples/05-app-config-phai-bat-with-fetch.ts`](examples/05-app-config-phai-bat-with-fetch.ts)

Demo folder không kèm file config này — đây là **lỗ hổng mà tài liệu cũ của folder bỏ sót**: code `examples/02`/`03` chỉ chạy đúng như comment ghi trên dự án Angular v21 **mặc định XHR**; phải thêm `withFetch()` (hoặc chờ v22 — fetch là default).

> **Tóm gọn 1 câu:** Cú pháp chỉ là đọc `res.responseType`, nhưng nhớ chân tường: app v21 chưa `withFetch()` thì field này là `undefined`, mọi nhánh if đều rơi vào else.

## Cách hoạt động chi tiết

Mục này lần theo đường đi của giá trị `responseType` từ browser tới object error.

### Luồng FetchBackend (`withFetch()`)

- Fetch API trả `Response.type` sẵn 5 nhãn; FetchBackend (#63043) copy `response.type` → `res.responseType`; CORS block cho ra 'opaque', network failure thuần là 'error', redirect ngoài same-origin bị opaque hóa thành 'opaqueredirect' — error handler nhờ đó đưa đúng thông điệp.

> 📄 **Sơ đồ:** [`examples/06-luong-fetchbackend-voi-fetch.txt`](examples/06-luong-fetchbackend-voi-fetch.txt)

### Luồng XHRBackend (mặc định v21)

- XMLHttpRequest không có khái niệm `response.type` → không tồn tại mapping nào để copy; `res.responseType === undefined`, code demo rơi vào nhánh else (`err.message`).

> 📄 **Sơ đồ:** [`examples/07-luong-xhrbackend-mac-dinh.txt`](examples/07-luong-xhrbackend-mac-dinh.txt)

Điểm dễ nhầm thứ hai: `responseType` **không liên quan** request option `responseType: 'json' | 'text' | ...` (kiểu body). Một bên là *nguồn gốc phản hồi theo Fetch spec*, một bên là *định dạng body you asked for* — cùng tên, khác tầng.

> **Tóm gọn 1 câu:** Giá trị được "nhặt" nguyên xi từ `Response.type` của fetch — backend nào không mô hình Fetch (XHR) thì không có gì để nhặt.

## So sánh công cụ chẩn đoán HTTP

| Tín hiệu | Có từ | Giá trị | Vấn đề |
|---|---|---|---|
| `status: 0` | luôn | biết "có gì đó sai" | 4+ nguyên nhân gộp một nhãn |
| `statusText` | ≤v20 | từng được dùng đoán | rỗng khi lỗi mạng/CORS, khác browser → **deprecated v21** |
| `err.message` | luôn | text do Angular dựng | chung chung, không phân biệt opaque/CORS |
| `responseType` | v21 + `withFetch()` | 5 nhãn Fetch spec | **undefined với XHR backend** |

> **Cách đọc bảng này:** cột "Vấn đề" giải thích vì sao cả một mục Deprecations của v21 chỉ có đúng một dòng — và vì sao bản vá (responseType) đi kèm điều kiện sử dụng của nó.

> **Tóm gọn 1 câu:** `responseType` là câu trả lời Angular cho chính sự thiếu tin cậy của `statusText` — nhưng chỉ phát huy trên đường ray Fetch.

## Khi nào dùng?

**Dùng (và nên bật `withFetch()`) khi:**

- App của bạn hay gọi cross-origin và dev phải debug CORS — phân nhánh message theo `responseType` như demo
- Chuẩn bị đường nâng cấp lên v22 (Fetch là default từ v22 — bật sớm để test hành vi, bao gồm cả progress events: upload progress **không hoạt động** với FetchBackend, cần `withXhr()` — xem docs making-requests)

**Không mong chờ gì khi:**

- App giữ XHR mặc định v21 — field tồn tại nhưng `undefined`; nếu cần debug CORS trên XHR, vẫn phải dựa Network panel của DevTools
- Bạn định dùng nó làm "kiểm tra kiểu body" — nhầm chức năng, xem mục flow

> **Tóm gọn 1 câu:** Đây là tính năng của dân debug CORS-on-Fetch; ai ở lại XHR thì coi như chưa có, và ai bật Fetch phải nhớ chuyện upload progress.

## Lưu ý khi dùng (pitfalls + version note)

1. **Version note:** vào v21.0.0 (19/11/2025), feat #63043; cùng release có deprecation `HttpResponseBase.statusText` (refactor #64176) — mục Deprecations DUY NHẤT của v21.
2. **Điều kiện populate (đính chính lớn nhất cho folder này):** tài liệu cũ của folder viết như thể `responseType` luôn sẵn — thực tế API docs ghi rõ chỉ có giá trị khi dùng FetchBackend (`withFetch()`); XHR default → `undefined`. Mọi ví dụ chạy thật phải thêm provider đó.
3. **Đừng nhầm với request option `responseType`** (`'json' | 'text' | 'blob'...`) — cùng tên, khác vật.
4. **Type là optional (`?:`)** — strict code phải xử lý nhánh `undefined`; đừng switch exhaustive 5 nhãn mà thiếu default.
5. **v22 đảo mặc định backend sang Fetch** (kèm `withFetch()` bị deprecate vì thừa) — nếu repo này có folder `9_angular-22`, đọc tiếp ở đó; còn ở v21, `withFetch()` vẫn là công tắc bật.
6. **Deprecate `statusText` không có nghĩa field biến mất** — nó vẫn tồn tại tới khi major sau gỡ; code cũ đọc `statusText` sẽ warning, cân nhắc chuyển sang `responseType` (kèm `withFetch()`) hoặc message parsing.

> **Tóm gọn 1 câu:** Ba câu thần chú: `withFetch()` trước đã, đừng nhầm hai `responseType`, và `statusText` đang trên đường ra cổng — `responseType` là người thế chỗ.

## Reference

- [Release notes 21.0.0 — GitHub](https://github.com/angular/angular/releases/tag/21.0.0)
- [PR #63043 — Add responseType property to HttpResponse and HttpErrorResponse](https://github.com/angular/angular/pull/63043)
- [HttpResponse API — angular.dev](https://angular.dev/api/common/http/HttpResponse)
- [Making requests — angular.dev](https://angular.dev/guide/http/making-requests)
- [Announcing Angular v21 — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
- [Angular 21 – what's new — angular.love](https://angular.love/angular-21-whats-new)
