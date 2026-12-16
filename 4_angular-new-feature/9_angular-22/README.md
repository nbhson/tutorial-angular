# Angular 22

## Ngày phát hành

Mục này liệt kê mốc thời gian của cả dòng release v22. Đọc để biết bản nào ra khi nào — các bản minor mang tính năng thật, không chỉ vá lỗi.

v21: 19/11/2025 · **v22.0.0: 03/06/2026** · v22.1.0: 29/07/2026 · v22.2.0: 23/09/2026 · v22.3.0: 18/11/2026 (patch mới nhất thời điểm viết: 22.3.3, 09/12/2026)

## Yêu cầu môi trường (Node / TypeScript)

Mục này ghi các con số phải khớp trước khi `ng update` — theo trang versioning chính thức.

| Hạng mục | Yêu cầu của Angular v22.x |
|---|---|
| Node.js | `^22.22.3 \|\| ^24.15.0 \|\| ^26.0.0` (Node 20 **không còn hỗ trợ**) |
| TypeScript | `>=6.0.0 <6.1.0` (changelog: "drop support for TypeScript 5.9") |
| RxJS | `^6.5.3 \|\| ^7.4.0` |
| zone.js (nếu chưa zoneless) | `~0.15.0 \|\| ~0.16.0` |
| Trình duyệt | "Baseline" web features, cutoff 07/05/2026 |

> **Cách đọc bảng này:** đây là điều kiện cần — lệch một ô (vd. đang Node 20) là nâng hạ tầng trước, đừng nâng Angular trước.

> **Tóm gọn 1 câu:** Angular 22 đòi Node ≥22.22.3 và TypeScript 6 — hai cú nhảy hạ tầng đáng kể so với v21.

## Tổng quan

Mục này vẽ bức tranh chung Angular 22 trước khi đi vào từng feature. Đọc để biết điểm nhấn của bản này là "ổn định hóa" chứ không phải "bày API mới loạn xạ".

Angular 22 chuyển một số tính năng thử nghiệm (experimental) từ v21 sang trạng thái ổn định (stable) và siết chặt framework xoay quanh signals, zoneless change detection và các form type-safe. Trang release chính thức liệt kê nhóm stabilized: **Signal Forms, Asynchronous Signals (resource/httpResource/rxResource) và Angular Aria**. Bản phát hành ít API hoàn toàn mới, tập trung nâng cấp những gì developers đã áp dụng phía sau các cờ `provideExperimental*`. Ví von: v22 không xây nhà mới mà hoàn thiện nội thất — đóng nốt các cửa experimental đang hé.

> **Tóm gọn 1 câu:** v22 = "dọn dẹp + mặc định hóa": stable hóa những gì v21 thử nghiệm, đổi mặc định (OnPush, fetch, params inheritance), siết type-safety và bảo mật.

## Tính năng chính

Mục này liệt kê 14 thay đổi đáng chú ý của dòng v22, mỗi mục một đoạn tóm tắt kèm link tới README chi tiết. Đọc để nắm nhanh trước khi chọn feature nào cần tìm hiểu sâu.

### 1. OnPush Là Mặc Định Mới
Các component mới mặc định dùng `ChangeDetectionStrategy.OnPush`. Angular giới thiệu `ChangeDetectionStrategy.Eager` (alias có từ v21.2) cho hành vi "check always" cũ. Migration `change-detection-eager` tự đánh dấu các component hiện có.

📄 [Chi tiết →](1_onpush-default/README.md)

### 2. Signal Forms Trở Nên Stable
Signal Forms phát hành dạng experimental ở v21 và nay trở thành stable (changelog: "graduate signal forms APIs to public API"). Kèm theo: `FieldState.getError()` có kiểu, `reloadValidation`, `debounce` cho validation async. Lưu ý đính chính: docs chính thức liệt kê built-in validators là `required/email/min/max/minLength/maxLength/minDate/maxDate/pattern` — **không có** validator tên `date`/`limit` (thông tin từng lan truyền chỉ có ở nguồn angular.love).

📄 [Chi tiết →](2_signal-forms-stable/README.md)

### 3. resource() và httpResource() Trở Nên Stable
Cả `resource()`, `httpResource()` và `rxResource()` chuyển sang stable. Lỗi rò rỉ subscription của `rxResource` đã được sửa; thêm special statuses cho params; composition qua `chain()`/snapshot. Những primitive này giữ dữ liệu bất đồng bộ bên trong signal graph.

📄 [Chi tiết →](3_resource-httpresource-stable/README.md)

### 4. WebMCP — MCP Chạy Trong Trình Duyệt (Experimental)
Angular 22 cung cấp client WebMCP dạng **experimental** (không phải stable). Bạn có thể expose signals, models hoặc actions cho AI agent trực tiếp trong trình duyệt mà không cần glue phía server.

📄 [Chi tiết →](4_webmcp/README.md)

### 5. Tạo Service: `@Service` và `injectAsync`
Mới trong v22.0 là decorator `@Service` (gọn hơn `@Injectable`) và helper `injectAsync()` (trả về `() => Promise<T>`, gọi `await this.exporter()`). `inject()` có từ v14, không phải mới. Riêng schematic migrate `ng generate @angular/core:service` phải đợi **v22.1**.

📄 [Chi tiết →](5_service-injectAsync/README.md)

### 6. Router: Kế Thừa Params Theo Mặc Định
Các child routes tự động kế thừa params của parent route (`paramsInheritanceStrategy` mặc định đổi `'emptyOnly'` → `'always'` — breaking, có đường lùi tường minh).

📄 [Chi tiết →](6_router-params-inheritance/README.md)

### 7. linkedSignal: Option `set` Tùy Biến — **mới từ v22.1**
`linkedSignal` đã writable (`.set()`/`.update()`) từ tận v19. Cái mới là option `set(value, rawSet)` để viết ngược về source of truth — dòng changelog `add custom set option to linkedSignal` nằm ở **v22.1.0** (29/07/2026), không phải v22.0.0.

📄 [Chi tiết →](7_linkedsignal-set/README.md)

### 8. Comment Trong HTML Element
`<!-- -->` luôn hợp lệ từ trước. Mới trong v22 là comment `//` và `/* */` ngay trong thẻ mở của element để document properties/bindings. (Các nâng cấp template khác như arrow functions, spread thuộc dòng v21.x — xem `8_angular-21`.)

📄 [Chi tiết →](8_template-comments/README.md)

### 9. Siết Chặt Bảo Mật (Security Hardening)
Theo changelog + security advisories thật: sanitize `href` động trên SVG `<a>` (22.0), SSRF backslash URL (CVE-2026-41423), lệch URL resolution Unicode (CVE-2026-88056 — vá ở **22.1.4**), transfer-cache cache-key ambiguity (CVE-2026-68945 — vá 22.0.1/22.0.2), host-binding namespace sanitization (22.1, #69558).

📄 [Chi tiết →](9_security-hardening/README.md)

### 10. Cải Thiện Compiler và Type-Safety
Nổi bật: safe-navigation narrowing nullables và optional-chaining trả `undefined`, diagnostics `nullishCoalescingNotNullable`/`optionalChainNotNullable` (có migration tắt tạm), NG8023, `strictTemplates` mặc định true.

📄 [Chi tiết →](10_compiler-typesafety/README.md)

### 11. Language Service và DevTools
Theo changelog thật (v22.0): inlay hints trong template, Document Symbols cho templates, idle timeout cho `@defer`, `@Input` có transform; hỗ trợ `@boundary` trong LS sang **v22.2** mới có.

📄 [Chi tiết →](11_language-service-devtools/README.md)

### 12. HttpClient: `FetchBackend` Thành Default
`FetchBackend` thay `HttpXhrBackend` làm default `HttpBackend`. `withFetch()` nay deprecated (xóa an toàn). Muốn giữ upload progress thì dùng `provideHttpClient(withXhr())` vì Fetch không hỗ trợ upload progress. Option `reportProgress` deprecated, tách thành `reportUploadProgress` / `reportDownloadProgress`. JSONP (`HttpClient.jsonp`) deprecated từ **v22.1**.

> 📄 **Code ví dụ:** [`examples/01-12-httpclient-fetchbackend-thanh-default.ts`](examples/01-12-httpclient-fetchbackend-thanh-default.ts)

📄 [Chi tiết →](12_fetch-backend-default/README.md)

### 13. Router: `withComponentInputBinding` Options (+ Navigation API)
`withComponentInputBinding()` nhận thêm param `options`: `{ queryParams, unmatchedInputBehavior }`. Tắt bind queryParams khi tự quản lý query riêng; `unmatchedInputBehavior: 'undefinedIfStale'` tránh set `undefined` cho inputs chưa từng có trong router data. Router tích hợp Navigation API nguồn gốc từ v21.1 (experimental) và tiếp tục được sửa trong các bản 22.2.x.

> 📄 **Code ví dụ:** [`examples/02-13-router-navigation-api-withcomponentinputbinding-options.ts`](examples/02-13-router-navigation-api-withcomponentinputbinding-options.ts)

📄 [Chi tiết →](13_router-input-binding-options/README.md) · [Params inheritance →](6_router-params-inheritance/README.md)

### 14. Angular Aria Stable
`@angular/aria` (accordion, combobox, grid, listbox, menu, tabs, toolbar, tree) — bộ headless directives triển khai các pattern WAI-ARIA — được Angular liệt kê vào nhóm **Stabilized APIs** của v22: "Signal Forms, Asynchronous Signals, and Angular Aria are now stable". Package phát hành cùng nhịp core (`npm install @angular/aria`). Docs dành hẳn mục guide riêng, đánh dấu "New" trong navigation.

📄 Tham khảo: [Angular Aria overview](https://angular.dev/guide/aria/overview) · [Angular v22 Release](https://angular.dev/events/v22)

> **Tóm gọn 1 câu:** 14 mục trên gom về một câu: v22 stable hóa signals/forms/resource/aria, mặc định hóa OnPush + Fetch + params inheritance, và mở rộng router, compiler, IDE, bảo mật quanh đó.

## Cột mốc minor: 22.1 & 22.2 (nhịp release mới)

Mục này giải thích vì sao đọc "Angular 22 features" mà không chia theo minor thì dễ sai. Từ v22, Angular đổi lịch phát hành: **major mỗi 12 tháng** (thay vì 6), mỗi major có **4–6 bản minor** cách nhau ~8 tuần, hỗ trợ 24 tháng (12 active + 12 LTS). v23 dự kiến tháng 6/2027.

| Bản | Ngày | Một vài cái tên đáng chú ý |
|---|---|---|
| 22.0.0 | 03/06/2026 | OnPush default, Signal Forms/resource/Aria stable, `@Service`, `injectAsync`, FetchBackend default, comments trong thẻ mở |
| 22.1.0 | 29/07/2026 | **linkedSignal custom `set`**, migration `ng generate @angular/core:service`, host-binding namespace sanitization, JSONP deprecated, cache options cho credentialed requests |
| 22.2.0 | 23/09/2026 | ErrorBoundary programmatic APIs (#70463), LS hỗ trợ `@boundary`, `withRouterResources()` (developer preview), stabilize auto-cleanup injectors, template truy cập private props |
| 22.3.0 | 18/11/2026 | tiếp tục hoàn thiện (patch mới: 22.3.3 — 09/12/2026) |

> **Cách đọc bảng này:** khi một blog nói "mới trong Angular 22", tra đúng ô bản — ví dụ option `set` của linkedSignal nằm ở hàng 22.1, project khóa 22.0.x chưa có.

> **Tóm gọn 1 câu:** "Angular 22" giờ là cả một dòng release quanh năm — tính năng gắn chặt với minor, đừng nhớ mơ hồ "của v22".

## Bảng Tổng Kết

Mục này gom các thay đổi vào một bảng để đối chiếu nhanh trạng thái (stable / experimental / mới). Đọc bảng này trước, rồi chọn hàng nào cần thì quay lên đọc mục chi tiết tương ứng.

| Tính năng | Trạng thái | Thay đổi chính |
|---------|--------|------------|
| OnPush Mặc định | ✅ Stable (22.0) | Mặc định mới cho component; `Eager` thay hành vi cũ |
| Signal Forms | ✅ Stable (22.0) | Không còn experimental; `getError()`, `reloadValidation`, `debounce` |
| resource/httpResource/rxResource | ✅ Stable (22.0) | `params` (đổi từ `request` từ v20), đã sửa rò rỉ subscription; `debounced` vẫn experimental |
| Angular Aria | ✅ Stable (22.0) | Headless ARIA directives: toolbar, combobox, tree… |
| WebMCP | ⚠️ Experimental | MCP client chạy trong trình duyệt; annotation tool ở 22.2 |
| @Service/injectAsync | ✅ Mới (22.0) | `@Service` + `injectAsync() => Promise`; migrate schematic từ **22.1**; `inject()` có từ v14 |
| Params Inheritance | ✅ Mặc định (22.0) | Tự động trong router (`emptyOnly` → `always`) |
| linkedSignal `set` option | ✅ Mới (**22.1**) | Custom `set(value, rawSet)`; `.set()` có từ trước |
| Template Comments | ✅ Mới (22.0) | `//` và `/* */` trong thẻ mở (`<!-- -->` có từ trước) |
| Security Hardening | ✅ Chặt hơn (22.0→22.1.4) | SVG href, SSRF backslash, transfer-cache, host bindings |
| Type Safety | ✅ Cải thiện (22.0) | Safe-navigation narrowing, optional-chaining `undefined`, strictTemplates mặc định |
| Language Service | ✅ Cải thiện (22.0–22.2) | Inlay hints, Document Symbols, idle timeout defer, @boundary (22.2) |
| FetchBackend | ✅ Default (22.0) | `withFetch` deprecated; `reportUpload/DownloadProgress`; JSONP deprecated (22.1) |
| Router input binding | ✅ Mới options (22.0) | `queryParams`, `unmatchedInputBehavior` |

> **Cách đọc bảng này:** đọc cột Trạng thái trước — hàng ✅ Stable nghĩa là dùng thoải mái production, hàng ⚠️ Experimental nghĩa là cứ thử nghiệm nhưng đừng đưa lên hệ thống thật; ô trong ngoặc là minor chứa tính năng.

> **Tóm gọn 1 câu:** Nhìn bảng là thấy ngay hình dạng của v22: gần hết các hàng đều ✅ — bản stable hóa, chỉ còn WebMCP là experimental.

## Breaking Changes Đáng Chú Ý (tóm tắt từ changelog)

Mục này liệt kê những cú "đập vào mặt" khi nâng cấp — đọc trước khi `ng update` để không bất ngờ.

| Breaking | Chi tiết / đường lùi |
|---|---|
| OnPush mặc định | Migration `change-detection-eager` dán nhãn `Eager` cho component cũ |
| `paramsInheritanceStrategy` → `'always'` | Ghim `withRouterConfig({ paramsInheritanceStrategy: 'emptyOnly' })` |
| FetchBackend mặc định | Mất upload progress; lui bằng `provideHttpClient(withXhr())` (migration `http-xhr-backend` lo tự động) |
| `CanMatchFn` bắt buộc `currentSnapshot` | Có migration thêm đối số |
| `provideRoutes()` gỡ bỏ | Dùng `Routes` + providers phẳng |
| `ChangeDetectorRef.checkNoChanges()` gỡ | Dùng `fixture.detectChanges()` |
| `appRef.bootstrap` bỏ tham số thứ hai any/nullable; `createNgModuleRef`/`ComponentFactoryResolver`/`ComponentFactory` gỡ; Hammer.js gỡ | Theo mục Breaking Changes trong changelog |
| `nullishCoalescingNotNullable`/`optionalChainNotNullable` có thể nổ trên project cũ | Migration `ng update` tự suppress tạm; strictTemplates migration ghi `false` nếu chưa đặt |
| stream Resources (gồm rxResource) resolve đồng bộ khi nguồn phát đồng bộ | Hành vi chờ đổi — đọc kỹ nếu code assume async |
| forms: validator `min`/`max` không còn nhận chuỗi | Đổi sang number |

> **Cách đọc bảng này:** mỗi hàng là một hành động cần kiểm tra sau upgrade — cột phải là lệnh/thao tác cụ thể để thoát.

> **Tóm gọn 1 câu:** V22 "thân thiện" nhờ migration tự động — nhưng hãy đọc hết bảng này trước khi bấm update.

## Bài Học Chính

Mục này rút ra 5 bài học để bạn nhớ được tinh thần của v22 mà không cần nhớ từng API. Đọc để hiểu Angular đang đi về đâu.

1. **Ổn định hơn là mới lạ** — Angular 22 nâng cấp các tính năng experimental lên stable (Signal Forms, async signals, Angular Aria)
2. **Kiến trúc signal-first** — Mặc định mới (OnPush, zoneless, params inheritance) đều mặc định giúp code signal-first chạy đúng
3. **Type safety ở khắp nơi** — Mặc định chặt chẽ hơn (strictTemplates, diagnostics mới) giúp phát hiện lỗi lúc compile
4. **Trải nghiệm developer** — Template comments, inlay hints, Document Symbols, mẫu service `@Service()` gọn hơn
5. **Bảo mật mặc định** — Ba CVE/GHSA được vá trong chuỗi 22.0→22.1.4; nâng minor đều đặn nay là việc bảo trì định kỳ theo nhịp release mới

> **Tóm gọn 1 câu:** Angular 22 như đợt "kiểm kê và siết nẹp": signals làm xương sống, mọi thứ stable hóa, an toàn và type-safe hơn theo mặc định — và nhịp release chuyển sang minor đều đặn quanh năm.

## Reference

- [Angular v22 Release page — angular.dev/events/v22](https://angular.dev/events/v22)
- [Angular v22.0.0 changelog](https://github.com/angular/angular/releases/tag/v22.0.0) · [v22.1.0](https://github.com/angular/angular/releases/tag/v22.1.0) · [v22.2.0](https://github.com/angular/angular/releases/tag/v22.2.0)
- [Versioning & releases — angular.dev/reference/releases](https://angular.dev/reference/releases) · [Version compatibility](https://angular.dev/reference/versions)
- [Angular 22 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v22-c52bb83a4664)
- [Angular 22: Key Features and Changes — angular.love](https://angular.love/angular-22-key-features-and-changes)
