# Router: Kế Thừa Params Theo Mặc Định

## Mục này là gì?

Mục này nói về thay đổi mặc định của Router v22: params cha tự chảy xuống route con. Đọc để biết vì sao bạn xóa được một dòng cấu hình cũ trong project.

Angular 22 đổi giá trị mặc định của `paramsInheritanceStrategy` từ `'emptyOnly'` sang `'always'`: child routes tự động nhận params (và data) của parent route mà không cần khai báo gì thêm. Ví von: trước đây muốn con ăn thừa mâm của bố thì phải khai giấy tờ, giờ sinh ra đã tự có phần.

> **Tóm gọn 1 câu:** `users/:userId/posts/:postId` — ở route con, cả `postId` lẫn `userId` đều có sẵn trong `ActivatedRoute` ngay trên route con, không còn cần `paramsInheritanceStrategy: 'always'`.

## Vấn đề giải quyết

Mục này nói vì sao mặc định cũ gây khó và đổi mặc định giúp gì.

| Tình huống | Mặc định cũ (`emptyOnly`) | Mặc định v22 (`always`) |
|---|---|---|
| Route con cần param của cha | Phải thêm `paramsInheritanceStrategy: 'always'` từng route hoặc cấu hình global | Có sẵn, không cần làm gì |
| Đọc param cha trong guard con | Lần ngược `route.parent?.paramMap` | Param nằm ngay trong snapshot của route con |
| App cũ dựa vào hành vi emptyOnly | — | Giữ được bằng cách khai báo tường minh `'emptyOnly'` |

Mặc định cũ khiến đa số dự án phải lặp đi lặp lại một dòng cấu hình — Angular đảo mặc định về phía mà dev vẫn chọn.

> **Cách đọc bảng này:** hàng nào cột phải cũng ✅ — bảng liệt kê các kịch bản mà mặc định mới phục vụ luôn, thay vì phải khai báo.

> **Tóm gọn 1 câu:** Đổi mặc định biến dòng cấu hình phổ biến nhất của router-children thành code chết — ai cần hành vi cũ thì khai báo tường minh.

## Cú pháp

Mục này trích code thật từ `examples/` của demo.

### Khai báo route — không còn dòng cấu hình

> 📄 **Code ví dụ:** [`examples/01-cau-hinh-route-mac-inh-angular-22.ts`](examples/01-cau-hinh-route-mac-inh-angular-22.ts)

- Route lồng nhau khai báo bình thường; `children` tự thấy params của route cha (`postId` có sẵn, `userId` CŨNG có sẵn do kế thừa).

### Đọc params kế thừa trong component

> 📄 **Code ví dụ:** [`examples/02-truy-cap-params-ke-thua.ts`](examples/02-truy-cap-params-ke-thua.ts)

- Ở route con, cả `postId` lẫn `userId` đọc được từ cùng một `route.paramMap` — không cần cấu hình thêm.

### Trước v22 — phải viết tường minh

> 📄 **Code ví dụ:** [`examples/03-truoc-angular-22-bat-buoc-cau-hinh-thu.ts`](examples/03-truoc-angular-22-bat-buoc-cau-hinh-thu.ts)

- Trước v22: phải thêm `paramsInheritanceStrategy: 'always'` thủ công ngay tại route cha.

### Với route guards

> 📄 **Code ví dụ:** [`examples/04-voi-route-guards.ts`](examples/04-voi-route-guards.ts)

- Guard gắn trên route con thấy cả params của cha lẫn của con (file ví dụ kèm cả `route.parent?.paramMap` kiểu cũ để so sánh).

> **Tóm gọn 1 câu:** Giữ nguyên cách đọc `route.paramMap` — điều duy nhất thay đổi là param của cha giờ xuất hiện ở con mà không cần khai báo.

## Flow hoạt động từng bước

Mục này mô tả điều router làm khi resolve một URL lồng nhau.

- Ba bước kèm ghi chú xung đột key: match route cha/con và extract param → merge params cha vào snapshot route con (mặc định `'always'`) → component và guard đọc cả hai; param trùng tên thì con ghi đè, nên đặt tên phân cấp.

> 📄 **Kịch bản:** [`examples/07-kich-ban-resolve-url-long-nhau.txt`](examples/07-kich-ban-resolve-url-long-nhau.txt)

> **Tóm gọn 1 câu:** Router merge params cha xuống snapshot con ở bước kế thừa; mọi nơi đọc `ActivatedRoute` phía dưới đều thấy cả hai mà không cần làm gì thêm.

## Migration — giữ hành vi cũ nếu cần

Mục này trả lời câu hỏi app cũ nên làm gì sau upgrade.

Nếu codebase từng dựa vào việc route con **không** thấy param cha (vd. logic `param ?? parent-param`), ghim lại hành vi cũ khi cấu hình router:

- Một dòng `withRouterConfig({ paramsInheritanceStrategy: 'emptyOnly' })` đặt trong `provideRouter` để ghim lại hành vi cũ.

> 📄 **Code ví dụ:** [`examples/08-ghim-empty-only-trong-provide-router.ts`](examples/08-ghim-empty-only-trong-provide-router.ts)

Còn nếu bạn từng rải rác `'always'`, giờ bỏ được:

> 📄 **Code ví dụ:** [`examples/05-migration.ts`](examples/05-migration.ts)

- Cùng hành vi, ít cấu hình hơn — `{ path: 'users/:userId', children: [...] }` không cần dòng `paramsInheritanceStrategy` nào.

> ⚠️ Đây vẫn là **breaking change** theo changelog (`set default paramsInheritanceStrategy to 'always'`) — app có route trùng tên param giữa cha và con nên test kỹ sau upgrade.

> **Tóm gọn 1 câu:** Muốn như cũ thì ghim `withRouterConfig({ paramsInheritanceStrategy: 'emptyOnly' })`; muốn gọn thì xóa các dòng `'always'` thủ công.

## Mới v22: `withComponentInputBinding({ queryParams, unmatchedInputBehavior })`

Mục này giới thiệu phần thưởng kèm theo: input binding giờ tinh chỉnh được. (Chi tiết đầy đủ xem `13_router-input-binding-options/`.)

> 📄 **Code ví dụ:** [`examples/06-moi-v22-withcomponentinputbinding-queryparams-unmatchedinputbehavior.ts`](examples/06-moi-v22-withcomponentinputbinding-queryparams-unmatchedinputbehavior.ts)

| Option | Giá trị | Mô tả |
|--------|---------|-------|
| `queryParams` | `true` (default) / `false` | Có bind query params vào component inputs không |
| `unmatchedInputBehavior` | `'alwaysUndefined'` (default) / `'undefinedIfStale'` | `'alwaysUndefined'` set `undefined` khi không match để tránh stale; `'undefinedIfStale'` chỉ set `undefined` nếu input đó từng có trong router data của outlet này |

> **Cách đọc bảng này:** mỗi dòng là một option với hai giá trị — cột Giá trị nêu default và lựa chọn thay thế, cột Mô tả giải nghĩa từng giá trị dùng khi nào.

> **Tóm gọn 1 câu:** Params cha tự chảy xuống con, còn `withComponentInputBinding` thêm hai núm vặn: tắt bind query params và chọn cách xử lý input "lạc".

## Lưu ý các thay đổi router khác trong v22

1. **`CanMatchFn` nay bắt buộc tham số `currentSnapshot`** (breaking) — có migration tự thêm đối số tại các callsite.
2. **`provideRoutes()` bị gỡ** — dùng `Routes` type hoặc providers phẳng thay thế.
3. **`browserUrl` input** thêm cho routerLink (`adds browserUrl input support to router links`); `getResolvedTitleForRoute` đánh dấu strict typing.
4. Kèm cạnh đó là nhóm AI/router khác: `withRouterResources()` (developer preview từ **v22.2**) và auto-cleanup injectors ổn định ở v22.2 — liên quan trực tiếp tới demo WebMCP route-scoped (folder 4).

> **Tóm gọn 1 câu:** Ngoài kế thừa params, router v22 còn siết `CanMatchFn`, bỏ `provideRoutes` và mở đường cho router resources — đọc changelog trước khi upgrade app lớn.

## Reference

- [Angular v22.0.0 changelog — `set default paramsInheritanceStrategy to 'always'`, Add `options` for `withComponentInputBinding`](https://github.com/angular/angular/releases/tag/v22.0.0)
- [withComponentInputBinding API](https://angular.dev/api/router/withComponentInputBinding)
- [ComponentInputBindingOptions API](https://angular.dev/api/router/ComponentInputBindingOptions)
- [Router guide](https://angular.dev/guide/routing/common-router-tasks)
- [Angular 22: Key Features and Changes](https://angular.love/angular-22-key-features-and-changes)
