# Angular 19 New Features

Tổng hợp các feature mới trong Angular 19. Mỗi folder chứa một demo project minh họa cho feature cụ thể.

## Tổng quan theo nhóm

Mục này chia 11 feature của v19 thành 4 nhóm chủ đề, giúp bạn định vị nhanh thứ cần tìm trước khi lặn vào chi tiết từng folder.

### I. Signals & Reactivity

Mục này nói về các nâng cấp quanh Signals — "trái tim" reactive của Angular hiện đại. Đọc trước nếu bạn muốn nắm hướng đi signal-first của v19.

Angular 19 đẩy mạnh Signal-based architecture với các API mới:

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [linkedSignal](1_signals-reactivity/1_linkedSignal/README.md) | Writable signal tự động reset khi source thay đổi |
| 2 | [Resource API](1_signals-reactivity/2_api-resource/README.md) | Async data loading primitives với Signal |
| 3 | [updateEffect](1_signals-reactivity/3_update-effect/README.md) | Loại bỏ `allowSignalWrites` flag, thay đổi timing |
| 4 | [RxJS Interop](1_signals-reactivity/4_rxjs-tosignal/README.md) | Custom equality function cho `toSignal()` |

> **Cách đọc bảng này:** cột `#` trùng số thứ tự folder, cột Feature là link tới README chi tiết của feature, cột Mô tả tóm tắt feature làm gì.

> **Tóm gọn 1 câu:** Nhóm này giúp signal "viết được, tải async được, so sánh khéo hơn" — bốn mảnh ghép của kiến trúc signal-first.

### II. Lifecycle & Templates

Cải thiện mới cho component lifecycle và template syntax:

| # | Feature | Mô tả |
|---|---------|-------|
| 5 | [afterRenderEffect](2_lifecycle-templates/5_after-render-effect/README.md) | Lifecycle hook kết hợp render + effect — chỉ chạy khi dependency thay đổi |
| 6 | [`@let` Variable](2_lifecycle-templates/6_new-let-variable/README.md) | Khai báo biến cục bộ trong template (stable từ v19) |

> **Cách đọc bảng này:** hai dòng là hai tính năng làm template và lifecycle "sạch" hơn; Feature trỏ tới demo chi tiết, Mô tả nêu thay đổi chính.

> **Tóm gọn 1 câu:** v19 cho bạn hook render thông minh hơn (chỉ chạy khi cần) và biến cục bộ ngay trong template.

### III. Router & Dependency Injection

Nâng cấp hệ thống routing và DI:

| # | Feature | Mô tả |
|---|---------|-------|
| 7 | [Router Outlet Data](3_router-di/7_router-outlet-data/README.md) | `[routerOutletData]` input — truyền Signal data từ parent xuống routed child |
| 8 | [Query Param Handling](3_router-di/8_query-param-handling/README.md) | Default query params strategy qua `withRouterConfig()` |
| 9 | [Initializer Provider Function](3_router-di/9_initializer-provider-function/README.md) | `provideAppInitializer()` thay thế `APP_INITIALIZER` token |

> **Cách đọc bảng này:** mỗi dòng là một nâng cấp về routing/DI; Feature trỏ tới demo, Mô tả cho biết nó thay thế cách làm cũ nào.

> **Tóm gọn 1 câu:** Nhóm này rút gọn ba việc hay phải "làm dài dòng": truyền data qua outlet, xử lý query params, và đăng ký initializer.

### IV. Developer Experience & Diagnostics

Cải thiện lớn cho developer workflow và build performance:

| # | Feature | Mô tả |
|---|---------|-------|
| 10 | [TypeScript Isolated Modules](4_devex-diagnostics/10_typescript-isolated-modules/README.md) | Bật `isolatedModules` để transpile qua esbuild, boost 10% build time (có từ v18.2, không phải new v19) |
| 11 | [Angular Diagnostics](4_devex-diagnostics/11_new-angular-diagnostics/README.md) | Extended diagnostics — detect unused standalone imports |

> **Cách đọc bảng này:** hai dòng là hai công cụ "giúp dev sống dễ hơn": một cái tăng tốc build, một cái giúp compiler bắt lỗi sớm.

> **Tóm gọn 1 câu:** Nhóm này lo phần "đời sống dev": build nhanh hơn 10% và compiler tinh mắt hơn khi phát hiện code thừa.

> Ghi chú: hiện có 2 folder đều đánh số `10_` (`10_typescript-isolated-modules` + `10_new-angular-diagnostics`). Đúng ra nên là `10_` + `11_` để tránh trùng số thứ tự.

## ĐÁNH GIÁ TỔNG QUAN

Mục này chấm điểm nhanh v19: nên tận dụng gì, cần thận trọng gì, và khởi động từ đâu.

### Điểm mạnh:

1. **linkedSignal** — Gap giữa signal và computed được lấp đầy, writable + reactive
2. **Resource API** — Async data loading standardized với abort signal, loading state built-in
3. **`@let` in templates** — Template variables trở nên clean hơn, không cần workaround
4. **Router Outlet Data** — Data passing linh hoạt hơn giữa parent ↔ routed child
5. **Angular Diagnostics** — Compiler giúp bắt lỗi sớm, giảm bundle size
6. **Effect improvements** — `allowSignalWrites` bỏ đi, timing predict hơn
7. **Isolated Modules** — Build time giảm ~10% với esbuild transpilation

> **Tóm gọn 1 câu:** Bảy điểm mạnh đều xoay quanh một hướng đi: Signals gọn hơn, routing/DI dễ thở hơn, và build nhanh hơn.

### Điểm cần lưu ý:

1. **Resource API vẫn Developer Preview** — Chưa stable, API có thể thay đổi
2. **`afterRenderEffect()` vẫn Developer Preview** — Chưa nên dùng production
3. **Nhiều breaking changes từ v18** — Kiểm tra migration guide kỹ
4. **Isolated Modules** có thể gây type errors nếu project dùng `const enum` hoặc re-export type
5. **Default query params** là `replace`, không phải `preserve` — dễ gây surprise

> **Tóm gọn 1 câu:** Phần cần lưu ý đều là "hàng mới chưa kịp ổn định": developer preview, breaking changes từ v18, và vài default gây bất ngờ.

### Lời khuyên:

- **linkedSignal**: Bắt đầu dùng cho derived state cần override (form selections, UI state)
- **`@let`**: Thay thế `*ngIf="... as x"` pattern ngay lập tức
- **Resource API**: Thử nghiệm trên project mới, kết hợp với `httpResource` (v20)
- **Router Outlet Data**: Dùng thay shared service cho parent → routed child communication
- **isolatedModules**: Enable ngay — đảm bảo `useDefineForClassFields: true`
- **Diagnostics**: Bật `warning` trước, rồi upgrade lên `error` khi đã clean code
- **effect()**: An toàn hơn để ghi signal trong effect — tận dụng timing mới
- **Initializer providers**: Migrate từ `APP_INITIALIZER` token sang `provideAppInitializer()`

> **Tóm gọn 1 câu:** Khởi động an toàn: dùng ngay `@let` và linkedSignal, thử nghiệm Resource API, bật isolatedModules — còn những thứ dev preview thì chờ stable.

## Tính năng quan trọng khác trong Angular 19

| Feature | Mô tả | Ghi chú version |
|---------|-------|-----------------|
| **Standalone by default** | Components/directives/pipes mới sinh ra là standalone theo mặc định (`standalone: true` ngầm định) | ✅ Mới trong v19 |
| **Signal Inputs** | `input()` API tiếp tục được cải thiện | Có từ v17.1, không phải new v19 |
| **Model Inputs** | `model()` two-way binding cho child components | Có từ v17.2, không phải new v19 |
| **Zoneless improvements** | Zoneless mode tiếp tục được refinement (experimental) | Có từ v18, cải tiến dần ở v19 |
| **Incremental Hydration** | `withIncrementalHydration()` + `@defer (hydrate ...)` — hydrate từng phần thay vì toàn page | ✅ Mới trong v19 |
| **HMR kiểu mới** | Template HMR (hot swap template không cần refresh, hoàn thiện ở v19.1) | ✅ Mới v19/v19.1 |
| **`rxResource()` / `httpResource()`** | Resource chuyên cho Observable / HttpClient (`httpResource` stable từ v20) | ✅ Mới v19 (experimental) |
| **`strictStandalone` + `standalone default`** | Schematic `standalone-migration`, compiler flag `strictStandalone` | ✅ Mới v19 |
| **SSR `RenderMode` per-route** | `ServerRoute` — cấu hình `RenderMode.Prerender/Server/Client` cho từng route | ✅ Mới v19 |
| **`RouterLink` nhận `UrlTree`** | `[routerLink]` bind trực tiếp `UrlTree` thay vì chỉ string/array | ✅ Mới v19 |

> **Cách đọc bảng này:** mỗi dòng là một tính năng phụ; cột "Ghi chú version" là cột quan trọng nhất — phân biệt ✅ "mới trong v19" với các tính năng chỉ được "bổ sung, hoàn thiện" (có từ version cũ hơn).

> **Tóm gọn 1 câu:** Ngoài 11 feature chính, v19 còn bật standalone làm mặc định và thêm nhiều mảnh ghép SSR/HMR/hydration — nhớ soi cột version để biết cái nào thật sự mới.

## Yêu cầu

Mục này nói về điều kiện tối thiểu để chạy các demo trong repo.

- Angular 19+
- Node.js 18+

> **Tóm gọn 1 câu:** Cần Angular 19 trở lên và Node.js 18 trở lên là chạy được.

## Chạy thử

> 📄 **Code ví dụ:** [`examples/01-chay-thu.sh`](examples/01-chay-thu.sh)

## Tài liệu tham khảo

- [Angular 19 Release Blog](https://blog.angular.dev/meet-angular-v19-7b29dfd05b84)
- [linkedSignal API](https://angular.dev/api/core/linkedSignal)
- [Resource API Guide](https://angular.dev/guide/signals/resource)
- [What's New in Angular 19](https://angular.love/angular-19-whats-new)
- [Angular 19 Update Guide](https://angular.dev/update-guide)
- [Angular Official Documentation](https://angular.dev)