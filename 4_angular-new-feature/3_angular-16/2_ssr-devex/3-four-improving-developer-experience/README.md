# 4 cải thiện Developer Experience chính + extras (Angular 16)

> Angular 16 mang lại 4 DX improvements chính: Required inputs, Router input binding (`withComponentInputBinding`), esbuild+Vite (developer preview), self-closing tags - cùng các extras: Jest (experimental), CSP nonce, `DestroyRef`/`takeUntilDestroyed`, standalone tooling, TS5 decorators.

## 1. Required Inputs

Mục này nói về cách bắt buộc parent phải truyền input. Đọc để tránh bỏ sót props khi dùng component.

> 📄 **Code ví dụ:** [`examples/01-1-required-inputs.ts`](examples/01-1-required-inputs.ts)

Ví von: giống mẫu đơn có ô "bắt buộc điền" — thiếu ô đó là nộp đơn không được, khỏi cần giá trị mặc định lấp liếm.

> Không viết `@Input({ required: true }) title: string = ''` vì required + default value là mâu thuẫn: required nghĩa là parent **bắt buộc** truyền, còn `= ''` nghĩa là có fallback khi không truyền.

> **Tóm gọn 1 câu:** `@Input({required: true})` là ô đơn bắt buộc điền — đừng kèm giá trị mặc định vì hai ý đó mâu thuẫn nhau.

Nguồn official:
- https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d
- https://angular.dev/guide/components/inputs#required-inputs

## 2. Router Data as Component Inputs

Mục này nói về cách nhận dữ liệu route (params, data, query...) thẳng vào `@Input` của component, thay vì inject `ActivatedRoute`. Đọc để giảm boilerplate khi làm routing.

> 📄 **Code ví dụ:** [`examples/02-2-router-data-as-component-inputs.ts`](examples/02-2-router-data-as-component-inputs.ts)

**Precedence (theo official, từ cao xuống thấp):**
```
1. Resolved route data (resolve: {...})
2. Static data (data: {...})
3. Path params (/:id)
4. Optional/matrix params (;id=1)
5. Query params (?id=1)
```

Ví von: precedence như hàng chờ ưu tiên — resolved data có vé VIP vào trước, query params đứng cuối hàng.

> **Tóm gọn 1 câu:** Bật `withComponentInputBinding()` là router tự bơm data route vào `@Input` — nhớ thứ tự ưu tiên 1→5 ở trên để biết giá trị nào thắng khi trùng tên.

Nguồn official:
- https://angular.dev/guide/routing/routing-with-urlmatcher
- https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d

## 3. esbuild + Vite Dev Server (Developer Preview)

Mục này nói về "động cơ build" mới của v16. Đọc để biết vì sao project mới build và reload nhanh hơn.

> 📄 **Code ví dụ:** [`examples/03-3-esbuild-vite-dev-server-developer-preview.json`](examples/03-3-esbuild-vite-dev-server-developer-preview.json)

**Kết quả:** cải thiện đáng kể tốc độ build (con số 72% trong blog official chỉ đo trên cold production builds minh họa, không phải mọi project). Ở v16 `browser-esbuild` vẫn là **developer preview**; dev-server dùng **Vite**.

> **Tóm gọn 1 câu:** esbuild + Vite ở v16 là bản thử nghiệm của động cơ build nhanh — dùng được nhưng chưa stable.

Nguồn official:
- https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d
- https://v16.angular.io/guide/esbuild

## 4. Flexible ngOnDestroy với DestroyRef

Mục này nói về cách dọn dẹp tài nguyên mà không phải cả component mới có `ngOnDestroy`. Đọc để biết chỗ nào có injection context thì chỗ đó dọn được.

> 📄 **Code ví dụ:** [`examples/04-4-flexible-ngondestroy-voi-destroyref.ts`](examples/04-4-flexible-ngondestroy-voi-destroyref.ts)

> 📄 **Code ví dụ:** [`examples/05-4-flexible-ngondestroy-voi-destroyref.ts`](examples/05-4-flexible-ngondestroy-voi-destroyref.ts)

> `DestroyRef.onDestroy()` chỉ dùng trong component/directive/service có injection context, không gọi `service.destroy()` thủ công. Không tạo method `destroy()` riêng rồi gọi tay - framework tự gọi khi destroy.

Ví von: `DestroyRef` như dịch vụ dọn phòng khách sạn — bạn chỉ cần ghi "việc cần dọn" vào danh sách, khách trả phòng là họ tự dọn, không phải bạn canh giờ gọi.

> **Tóm gọn 1 câu:** `DestroyRef.onDestroy()` là danh sách việc dọn đăng ký trước — framework tự gọi lúc hủy, bạn đừng tự tay gọi `destroy()`.

Nguồn official:
- https://angular.dev/guide/components/lifecycle#ondestroy
- https://angular.dev/guide/rxjs-interop
- https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d

## 5. Self-Closing Tags

Mục này nói về cú pháp `<comp/>` viết tắt. Nhỏ thôi nhưng template sẽ bớt rác.

> 📄 **Code ví dụ:** [`examples/06-5-self-closing-tags.html`](examples/06-5-self-closing-tags.html)

> **Tóm gọn 1 câu:** Component không có content thì viết `<comp/>` cho gọn — như thẻ `<img>` vậy.

## 6. Jest Support (Experimental)

Mục này nói về runner test mới thay Karma. Đọc để biết vì sao chưa nên vội dùng.

> 📄 **Code ví dụ:** [`examples/07-6-jest-support-experimental.json`](examples/07-6-jest-support-experimental.json)

> Jest builder ở v16 vẫn là **experimental**, thay thế thử nghiệm cho Karma/Jasmine. Chưa nên dùng production.

> **Tóm gọn 1 câu:** Jest ở v16 chỉ là bản dùng thử — thích thì nghịch, đừng đưa vào production.

Nguồn official:
- https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d

## 7. CSP Support

Mục này nói về cách Angular sống hòa hợp với Content Security Policy. Đọc để tránh script bị chính security policy của bạn chặn.

> 📄 **Code ví dụ:** [`examples/08-7-csp-support.html`](examples/08-7-csp-support.html)

> 📄 **Code ví dụ:** [`examples/09-7-csp-support.ts`](examples/09-7-csp-support.ts)

> **Tóm gọn 1 câu:** Truyền nonce qua `ngCspNonce` để Angular được "giấy thông hành" qua CSP.

## 8. Zone.js Configuration

Mục này nói về cấu hình zone.js — nền tảng mà change detection của v16 dựa vào.

> 📄 **Code ví dụ:** [`examples/10-8-zone-js-configuration.ts`](examples/10-8-zone-js-configuration.ts)

## 9. Extras: takeUntilDestroyed + standalone tooling + TS5 + autocomplete imports

Mục này gom các cải thiện nhỏ gọn ghép — đọc lướt để biết có gì mới ngoài các mục lớn ở trên.

> 📄 **Code ví dụ:** [`examples/11-9-extras-takeuntildestroyed-standalone-tooling-ts5-autocomplete-imports.ts`](examples/11-9-extras-takeuntildestroyed-standalone-tooling-ts5-autocomplete-imports.ts)

> 📄 **Code ví dụ:** [`examples/12-9-extras-takeuntildestroyed-standalone-tooling-ts5-autocomplete-imports.sh`](examples/12-9-extras-takeuntildestroyed-standalone-tooling-ts5-autocomplete-imports.sh)

- **TypeScript 5 + decorators chuẩn mới:** Angular 16 hỗ trợ TS >= 4.9.3 và < 5.2.0 (TS5 decorators không cần `experimentalDecorators`), tương thích tốt hơn với `useDefineForClassFields`.
- **Autocomplete imports trong template:** Language Service tự gợi ý import component/pipe standalone khi dùng trong template, giảm import tay.

> **Tóm gọn 1 câu:** Gói extras gồm `takeUntilDestroyed` dọn subscription, tooling standalone, TS5 decorators và autocomplete import trong template.

Nguồn official:
- https://angular.dev/guide/rxjs-interop
- https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d
- https://v16.angular.io/guide/update-to-version-16

## Summary

Mục này gom tất cả lại thành một bảng tra nhanh. Đọc theo từng dòng để nhớ v16 có gì.

| Feature | Mô tả | Impact |
|---------|-------|--------|
| Required Inputs | `@Input({required:true}) title!: string` | Type safety |
| Router Input Binding | `provideRouter(routes, withComponentInputBinding())` | Less boilerplate |
| esbuild + Vite (developer preview) | `browser-esbuild`, 72% chỉ trên cold prod builds minh họa | DX |
| Self-closing tags | `<comp/>` thay vì `<comp></comp>` | Clean code |
| Jest support (experimental) | Alternative to Karma | Testing DX |
| CSP Support | `ngCspNonce` attribute | Security |
| Flexible destroy | `DestroyRef.onDestroy()` / `takeUntilDestroyed()` | Better cleanup |
| Standalone tooling + TS5 | `ng new --standalone`, migration schematic, TS5 decorators | DX |

> **Cách đọc bảng này:** mỗi dòng là một cải thiện của v16; cột Mô tả nêu cú pháp/API cụ thể, cột Impact cho biết nó tốt cho mặt nào (type safety, DX, security...).

> **Tóm gọn 1 câu:** Bảng này là "menu tổng" của v16 — mỗi dòng một món giúp code gọn, build nhanh, test dễ hơn.

---

**Summary**: Angular 16 DX improvements giúp code gọn hơn, build nhanh hơn, và testing dễ hơn. Required inputs và router input binding (bật qua `withComponentInputBinding`) giảm boilerplate.