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

## Tổng quan theo nhóm

Mục này vẽ bức tranh chung Angular 22 trước khi đi vào từng feature. Đọc để biết điểm nhấn của bản này là "ổn định hóa" chứ không phải "bày API mới loạn xạ".

Angular 22 chuyển một số tính năng thử nghiệm (experimental) từ v21 sang trạng thái ổn định (stable) và siết chặt framework xoay quanh signals, zoneless change detection và các form type-safe. Trang release chính thức liệt kê nhóm stabilized: **Signal Forms, Asynchronous Signals (resource/httpResource/rxResource) và Angular Aria**. Bản phát hành ít API hoàn toàn mới, tập trung nâng cấp những gì developers đã áp dụng phía sau các cờ `provideExperimental*`. Ví von: v22 không xây nhà mới mà hoàn thiện nội thất — đóng nốt các cửa experimental đang hé.

> **Tóm gọn 1 câu:** v22 = "dọn dẹp + mặc định hóa": stable hóa những gì v21 thử nghiệm, đổi mặc định (OnPush, fetch, params inheritance), siết type-safety và bảo mật.

## Tính năng chính theo nhóm

Mục này chia 14 thay đổi đáng chú ý của dòng v22 thành 6 nhóm chủ đề — khớp với cấu trúc folder bên trong. Đọc bảng của từng nhóm để định vị, rồi bấm link "Chi tiết" để đi sâu.

### I. Stable APIs (Stabilized từ v21)

Nhóm này gồm những API "chín muồi" — v22 đóng gói các tính năng từng experimental thành stable chính thức.

| # | Feature | Mô tả |
|---|---------|-------|
| 2 | [Signal Forms Stable](1_stable-apis/2_signal-forms-stable/README.md) | Forms API dựa trên Signals graduate lên stable; `FieldState.getError()` có kiểu, `reloadValidation`, `debounce` cho validation async |
| 3 | [resource() / httpResource() Stable](1_stable-apis/3_resource-httpresource-stable/README.md) | `resource()`, `httpResource()`, `rxResource()` chuyển stable; sửa lỗi rò rỉ subscription; special statuses cho params; composition qua `chain()` |
| 4 | [WebMCP (Experimental)](1_stable-apis/4_webmcp/README.md) | MCP client chạy trong trình duyệt — expose signals/models/actions cho AI agent, **experimental** |

> **Cách đọc bảng này:** cột `#` là số thứ tự demo project tương ứng, cột Feature là link tới folder tài liệu, cột Mô tả tóm tắt feature làm gì.

> **Tóm gọn 1 câu:** Ba mảnh experimental của v21 (Signal Forms, async signals, WebMCP) giờ đã thành công dân stable — chỉ WebMCP còn thử nghiệm.

### II. API mới trong v22

Nhóm này gồm những API hoàn toàn mới ra mắt trong v22 — thứ mà v21 không có.

| # | Feature | Mô tả |
|---|---------|-------|
| 5 | [@Service và injectAsync](2_new-apis/5_service-injectAsync/README.md) | Decorator `@Service` gọn hơn `@Injectable` + helper `injectAsync()` trả `() => Promise<T>`; schematic migrate đợi v22.1 |
| 7 | [linkedSignal: option `set`](2_new-apis/7_linkedsignal-set/README.md) | `set(value, rawSet)` viết ngược về source of truth — **mới từ v22.1**, không phải v22.0 |
| 8 | [Template Comments](2_new-apis/8_template-comments/README.md) | Comment `//` và `/* */` ngay trong thẻ mở để document properties/bindings (`<!-- -->` có từ trước) |

> **Cách đọc bảng này:** mỗi dòng là một API mới toanh của v22; lưu ý cột Mô tả ghi rõ mục nào thuộc minor 22.1.

> **Tóm gọn 1 câu:** v22 ban tặng bộ ba món mới: service khai báo gọn hơn, linkedSignal viết ngược được, và comment ngay trong template.

### III. Router

Nhóm này gồm hai nâng cấp quanh hệ thống routing của v22.

| # | Feature | Mô tả |
|---|---------|-------|
| 6 | [Params Inheritance mặc định](3_router/6_router-params-inheritance/README.md) | Child routes tự kế thừa params của parent (`emptyOnly` → `always` — breaking, có đường lùi tường minh) |
| 13 | [withComponentInputBinding options](3_router/13_router-input-binding-options/README.md) | Nhận param `options`: `{ queryParams, unmatchedInputBehavior }`; Navigation API tiếp tục hoàn thiện |

> **Cách đọc bảng này:** hai dòng là hai thay đổi về "lối đi" của router; Feature trỏ tới folder chi tiết, Mô tả nêu hành vi mới và điểm cần cẩn trọng.

> **Tóm gọn 1 câu:** Router v22 tự động kế thừa params và cho `withComponentInputBinding()` tinh chỉnh cách bind — mạnh hơn nhưng nhớ đọc phần breaking.

### IV. Defaults mới

Nhóm này gồm những thứ v22 đổi thành mặc định — bạn hưởng lợi mà không cần cấu hình gì.

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [OnPush là mặc định mới](4_defaults/1_onpush-default/README.md) | Component mới dùng `ChangeDetectionStrategy.OnPush`; `Eager` thay hành vi "check always" cũ; migration `change-detection-eager` |
| 12 | [FetchBackend thành default](4_defaults/12_fetch-backend-default/README.md) | `FetchBackend` thay `HttpXhrBackend`; `withFetch()` deprecated; mất upload progress — lui bằng `provideHttpClient(withXhr())` |

> **Cách đọc bảng này:** mỗi dòng là một default mới; đọc cột Mô tả để biết mình được hưởng gì và cần làm gì sau upgrade.

> **Tóm gọn 1 câu:** Hai default mới — OnPush và FetchBackend — giúp app nhanh hơn sẵn, nhưng đọc kỹ phần đường lùi trước khi upgrade.

### V. Tooling & Developer Experience

Nhóm này gồm các cải thiện giúp dev làm việc dễ thở hơn: compiler chặt hơn, IDE thông minh hơn.

| # | Feature | Mô tả |
|---|---------|-------|
| 10 | [Compiler & Type-Safety](6_security-type-safety/10_compiler-typesafety/README.md) | Safe-navigation narrowing, optional-chaining trả `undefined`, diagnostics mới, `strictTemplates` mặc định true |
| 11 | [Language Service & DevTools](5_tooling-devex/11_language-service-devtools/README.md) | Inlay hints trong template, Document Symbols, idle timeout cho `@defer`; `@boundary` từ v22.2 |

> **Cách đọc bảng này:** hai dòng là hai công cụ "trợ lý vô hình" — compiler bắt lỗi sớm hơn, IDE gợi ý nhiều hơn.

> **Tóm gọn 1 câu:** Nhóm này lo phần "đời sống dev": code chặt kiểu hơn ngay lúc viết và IDE hiểu template sâu hơn.

### VI. Security Hardening

Nhóm này gồm chuỗi vá bảo mật trải dài các bản patch của dòng v22.

| # | Feature | Mô tả |
|---|---------|-------|
| 9 | [Security Hardening](6_security-type-safety/9_security-hardening/README.md) | Sanitize `href` động trên SVG, SSRF backslash URL (CVE-2026-41423), lệch URL Unicode (CVE-2026-88056 — vá 22.1.4), transfer-cache ambiguity, host-binding namespace |

> **Cách đọc bảng này:** một dòng duy nhất nhưng gói nhiều CVE — đọc folder chi tiết để biết mình cần bản patch nào.

> **Tóm gọn 1 câu:** V22 siết chặt bảo mật mặc định — nâng minor đều đặn nay là việc bảo trì định kỳ.

> Ghi chú: ngoài 14 mục trên, **Angular Aria cũng đã stable trong v22** (tham khảo: [Angular Aria overview](https://angular.dev/guide/aria/overview) · [Angular v22 Release](https://angular.dev/events/v22)) — không có folder demo riêng nên không nằm trong bảng.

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

Mục này gom các thay đổi vào một bảng để đối chiếu nhanh trạng thái (stable / experimental / mới). Đọc bảng này trước, rồi chọn hàng nào cần thì bấm link trong bảng "Tính năng chính theo nhóm" phía trên để đi sâu.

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
