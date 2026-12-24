# Angular 20 New Features (20.0.0 — 28/05/2025)

Tổng hợp các feature xoay quanh Angular 20. Mỗi folder chứa demo minh họa cho một feature — **3 folder là project Angular hoàn chỉnh chạy được, phần còn lại chỉ có thư mục `examples/`** (snippet để chép vào project).

> Nguồn chính: https://blog.angular.dev/announcing-angular-v20-b5c9c06cf301,
> https://github.com/angular/angular/releases/tag/20.0.0
>
> Lưu ý version (đã hiệu chỉnh):
> - `input()` / `signal()` / `computed()` đã stable **trước v20** (v17–v19).
>   Batch stable **trong v20** là `effect` (stable), `linkedSignal` (#60741/#60865),
>   `toSignal` (#60442), `toObservable` (#60449).
> - `resource()` / `httpResource()` trong v20 vẫn là **experimental**
>   (stable từ v22 — xem https://angular.dev/api/common/http/httpResource).
> - `Signal Forms` là v21, `Selectorless` là v21 (không phải v20). Không liệt kê ở đây.
> - Không có `ng-slot`. Docs chính thức vẫn là `ng-content` + fallback.
> - `ViewEncapsulation.None/Emulated/ShadowDom` có từ lâu. **Trong v20 không thêm option mới**;
>   option cách ly hoàn toàn `ExperimentalIsolatedShadowDom` chỉ xuất hiện ở **v21** (experimental).
>   `encapsulation: 'none'` KHÔNG phải native CSS mới.

## Tổng quan theo nhóm

### I. New Features in Templates & Routing

Mục này nói về sức mạnh mới của template và routing trong v20. Đọc mục này để biết feature nào thật sự mới, feature nào chỉ là nhắc lại (đã được đánh dấu rõ ngay trong bảng).

Angular 20 đẩy mạnh power cho template layer và upgrade routing system:

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [`@let` in Templates](1_new-feature/1_new-feature-in-template/) | Khai báo biến cục bộ — ra mắt **v18.1**, KHÔNG phải v20 (nhắc lại để dùng đúng) |
| 2 | [Async Redirect Function](1_new-feature/2_asynchronous-redirect-function/) | `redirectTo`/`RedirectFn` hỗ trợ async (`Promise`\|`Observable`) — mới v20 (#60863); sync function có từ trước |
| 3 | [Abort Redirection](1_new-feature/3_abort-redirection/) | `Navigation.abort()` — mới v20 (#60380). KHÔNG có `.aborted` |
| 4 | [`ngComponentOutlet`](1_new-feature/4_ng-component-outlet-DYNAMIC-COMPONENT/) | **Pre-existing (v14–v16)** — KHÔNG phải mới v20; v20 chỉ polish (input binding #60137, two-way #60342, outputs #60137) |
| 5 | [`Injector.destroy()`](1_new-feature/5_injector-destroy/) | Mới v20 (#60054, `DestroyableInjector`) — xem https://angular.dev/api/core/Injector |
| 6 | [Keepalive Fetch Requests](1_new-feature/6_keepalive-fetch-requests/) | `keepalive` là **flag native fetch per-request** (#60621): `http.get(url, { keepalive: true })` + `withFetch()`. KHÔNG có `withKeepalive()` |
| 7 | [ScrollOptions ViewportScroller](1_new-feature/7_viewportscroller-scrolloptions/) | Đúng là `withInMemoryScrolling(options: InMemoryScrollingOptions)` + `ViewportScroller.scrollToPosition/scrollToAnchor(pos, ScrollOptions)` (#61002). KHÔNG có `withViewPortScroller({...scrollOffset})` |

> **Cách đọc bảng này:** cột `#` trùng số thứ tự folder demo, cột Feature là link tới demo project, cột Mô tả vừa tóm tắt feature vừa ghi rõ trạng thái thật (mới v20 hay nhắc lại) — đọc cột Mô tả cẩn thận vì nhiều dòng là "đính chính".

> **Tóm gọn 1 câu:** Nhóm này là kho công cụ mới cho template và routing của v20, kèm các "tem xác thực" cho biết feature nào thật, feature nào chỉ nhắc lại.

### II. Developer Experience

Mục này nói về các thay đổi giúp đời lập trình viên nhẹ nhàng hơn: chạy nhanh, debug dễ, tooling tốt. Đọc để biết tooling nào của v20 đáng dùng.

Cải thiện lớn cho developer workflow và debugging:

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [Zoneless Change Detection](2_developer-experience/1_zoneless-change-detection-FULL-VERSION/) | `provideZonelessChangeDetection()` — v20 là **Developer Preview** (+`provideBrowserGlobalErrorListeners` #60704); stable 20.2, default 21 |
| 2 | [Signal Diagnostics](2_developer-experience/2_signal-diagnostics/) | KHÔNG có `.debug` public API — feature thật là DevTools signals + `provideCheckNoChangesConfig()` (#60906) |
| 3 | [Template Type Checking](2_developer-experience/3_template-type-checking/) | `strictTemplates` có từ **v9** — mới trong v20 chỉ là host-bindings polish (#60267) + extended diagnostics (#60495/#60279/#59443) |
| 4 | [angular.dev](2_developer-experience/4_angular-dev/) | Launch từ **v17–v18**, KHÔNG phải v20 — chỉ nhắc lại |
| 5 | [angular.dev CLI](2_developer-experience/5_angular-dev-cli/) | KHÔNG có `ng analyze` / `ng performance` — CLI thật v20: schematic `--zoneless`, template HMR default, `ng update`, `TestBed.tick()` |

> **Cách đọc bảng này:** mỗi dòng là một cải thiện cho workflow developer; Feature trỏ tới folder demo chi tiết, Mô tả nêu đúng trạng thái trong v20 (preview, nhắc lại hay đính chính).

> **Tóm gọn 1 câu:** Nhóm này là "bộ đồ nghề" của developer trong v20 — zoneless dần chín, diagnostics thông minh hơn, và nhiều cái tên nghe quen chỉ được nhắc lại chứ không mới.

### III. API Stability Changes

Mục này nói về các API nào đã "chín" (stable) trong v20, API nào còn xanh (experimental). Đọc mục này để quyết định API nào an toàn dùng production.

Batch **stable trong v20** là `effect`, `linkedSignal` (#60741/#60865),
`toSignal` (#60442), `toObservable` (#60449).
`signal()` / `computed()` stable từ **v17.0**; `input()` / `output()` / `model()` stable từ **v19.0**
(commit `1b1519224d`) — đều **trước** v20, chỉ nhắc lại.
`resource()` / `httpResource()` trong v20 vẫn là **experimental** (stable từ v22).

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [Signal Inputs Stable](3_api-stability-changes/1_signal-inputs-stable/) | `input()` stable từ **v19.0** — nhắc lại, không phải mới v20 |
| 2 | [Model Inputs Stable](3_api-stability-changes/2_model-inputs-stable/) | `model()` stable từ **v19.0** — nhắc lại, không phải mới v20 (kèm demo 4 cách bind) |
| 3 | [Linked Signals Stable](3_api-stability-changes/3_linked-signals-stable/) | `linkedSignal()` chính thức stable **trong v20** (#60741/#60865) |
| 4 | [Resource API](3_api-stability-changes/4_resource-api/) | `resource()` **experimental trong v20** (stable v22) — `params` + `loader`, không phải `request/query` |
| 5 | [HttpResource](3_api-stability-changes/5_http-resource/) | `httpResource()` **experimental trong v20** — `request` bắt buộc là reactive function, `parse` (không phải `map`) |
| 6 | [Content Projection với ng-slot](3_api-stability-changes/6_content-projection-ng-slot/) | ⚠️ **INVENTED — KHÔNG tồn tại**: không có `ng-slot`. Docs chính thức vẫn là `ng-content` + fallback |
| 7 | [CSS Native Encapsulation](3_api-stability-changes/7_css-native-encapsulation/) | ⚠️ v20 **KHÔNG** thêm option encapsulation nào. `ViewEncapsulation.None/Emulated/ShadowDom` có từ lâu; option mới `ExperimentalIsolatedShadowDom` chỉ xuất hiện ở **v21** (experimental) |

> **Cách đọc bảng này:** đọc theo cột Mô tả để biết từng API đã stable từ khi nào — chìa khóa phân biệt "stable trong v20" (dùng được ngay) và "stable trước v20" (nhắc lại) hay "experimental" (chờ v22).

> **Tóm gọn 1 câu:** Trong v20, signal APIs được "rót mứt hoàn tất" với batch stable mới, còn `resource()`/`httpResource()` vẫn đang ủ thêm đến v22.

## IV. Ổn định khác trong v20 (bổ sung cho đúng release notes)

Mục này là phần "lượm phần còn lại" của release notes v20 — những thay đổi nhỏ nhưng quan trọng, đặc biệt các breaking changes cần biết trước khi upgrade.

- **Incremental hydration + route-level render mode stable** (SSR).
- **Breaking:** `afterRender` → `afterEveryRender` (đổi tên).
- `provideBrowserGlobalErrorListeners()` (#60704, đi cùng zoneless preview).
- Template: **tagged template literals** (#59947) — lưu ý **untagged** (`` `Hello ${x}` ``) đã có từ **v19.2** (#59230), không phải v20.
  Thêm `in` operator (#58432), `void` & `**` (#59894).
- **Template HMR**: mặc định đã bật từ **v19.1**, **graduated sang stable trong v20**; schematic `--zoneless`.
- **Breaking yêu cầu môi trường:** Node `>=20.11.1` (drop Node 18), TypeScript, `TestBed` (xem release notes), xóa `ng-reflect` khỏi DOM test.

> **Tóm gọn 1 câu:** Phần còn lại của v20 gồm SSR ổn định hơn, một vài breaking changes môi trường (Node 20.11.1+, ng-reflect) — nhớ kiểm tra trước khi nâng cấp.

## V. ĐÁNH GIÁ TỔNG QUAN

Mục này chốt lại v20 đáng giá ở đâu và cần cẩn trọng gì. Đọc trước khi quyết định upgrade.

### Điểm mạnh:

1. **Template compiler mạnh hơn nhiều** – tagged template literals, `in`, `void`, `**` đưa template gần hơn với JavaScript
2. **Signal APIs finally stable** – Đủ tự tin để dùng production
3. **Zoneless đang tiến gần** – Developer preview là bước quan trọng
4. **Diagnostics thông minh hơn** – Giúp bắt lỗi sớm, đặc biệt khi migrate
5. **Dynamic components gọn hơn** – `ngComponentOutlet` có từ trước, v20 thêm polish (input/two-way/outputs binding) giảm boilerplate

> **Tóm gọn 1 câu:** Điểm mạnh của v20 xoay quanh một ý: template mạnh hơn, signals chín muồi hơn — nền tảng hướng Signal ngày càng vững.

### Điểm cần lưu ý:

1. **Breaking changes đáng kể** – Node 18 bị drop (>=20.11.1), ng-reflect bị xóa, `afterRender` → `afterEveryRender`
2. **Zoneless mới chỉ Developer Preview trong v20** (stable 20.2, default 21) – cần test kỹ trước khi migrate
3. **`resource()` / `httpResource()` vẫn experimental trong v20** (stable v22)

> **Tóm gọn 1 câu:** Cần lưu ý phần lớn là "rào cản khi lên dốc": breaking môi trường, zoneless còn non, resource API chưa chín.

### Lời khuyên:

- Nên upgrade sớm để tận dụng template features mới và batch Signal APIs stable trong v20 (`effect`, `linkedSignal`, `toSignal`/`toObservable`)
- Kiểm tra test suite vì ng-reflect removal + TestBed breaking có thể gây test failures
- Bắt đầu thử zoneless trên project mới hoặc non-critical features
- Không dùng `ng-slot` / `withKeepalive()` / `ng analyze` / `ng performance` / `encapsulation: 'none'` như "mới v20" — đều là nội dung invented đã được đánh dấu trong từng folder

> **Tóm gọn 1 câu:** Lời khuyên: nâng cấp sớm để hưởng signals stable, nhưng kiểm tra test suite kỹ và né các API "ma" chưa tồn tại.

## Yêu cầu

Mục này nói về điều kiện tối thiểu để chạy demo. Lưu ý v20 đòi Node 20.11.1 trở lên — cũ hơn là không chạy.

- Angular 20+
- Node.js >=20.11.1 (drop Node 18)

> **Tóm gọn 1 câu:** Cần Angular 20+ và Node 20.11.1+ — v20 không còn chơi với Node 18.

## Chạy thử

Mục này hướng dẫn chạy demo. Lưu ý: chỉ **3 folder là project Angular hoàn chỉnh** chạy được bằng `ng serve` — `1_new-feature/1_new-feature-in-template`, `1_new-feature/2_asynchronous-redirect-function`, và `1_new-feature/4_ng-component-outlet-DYNAMIC-COMPONENT`. Các folder còn lại chỉ chứa thư mục `examples/` (snippet minh họa), không có `package.json` — hãy chép code vào một project Angular 20 để chạy.

- Lệnh chạy demo áp dụng cho 3 folder là project Angular hoàn chỉnh (`npm install` + `ng serve`).

> 📄 **Code ví dụ:** [`examples/01-chay-thu.sh`](examples/01-chay-thu.sh)

> **Tóm gọn 1 câu:** Muốn chạy thật, chọn một trong 3 folder có `package.json`; phần lớn folder khác chỉ có `examples/` để đọc-chép, không `ng serve` trực tiếp được.

## Reference URL chính thức
- [Announcing Angular v20 — blog chính thức](https://blog.angular.dev/announcing-angular-v20-b5c9c06cf301)
- [Angular v20.0.0 Release Notes — GitHub](https://github.com/angular/angular/releases/tag/20.0.0)
- [Angular Update Guide v19.0 → v20.0](https://angular.dev/update-guide?v=19.0-20.0)
- [ViewEncapsulation — Angular API](https://angular.dev/api/core/ViewEncapsulation)
- [Expression Syntax — Angular Guide](https://angular.dev/guide/templates/expression-syntax)
