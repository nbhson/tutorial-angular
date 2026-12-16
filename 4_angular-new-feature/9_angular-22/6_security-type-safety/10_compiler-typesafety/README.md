# Cải Thiện Compiler và Type-Safety

## Mục này là gì?

Mục này nói về cách compiler Angular 22 soi template chặt hơn. Đọc để biết vì sao sau khi upgrade có thể xuất hiện diagnostic mới — và đó là điều tốt, không phải hỏng hóc.

V22 siết tầng type-check của template expression quanh hai feat chính: **safe-navigation narrowing** (`?.`/`?[]` thu hẹp kiểu nullable đúng như TS mong đợi) và **optional chaining trả `undefined`** (nhất quán với JavaScript). Kèm theo đó là một loạt binding bị siết (throw lúc compile) và hai extended diagnostics có thể "báo ồ ạt" trên project cũ. Ví von: compiler giờ như giáo viên chấm bài kỹ hơn — sai trước đây "lọt", nay bị gạch đỏ ngay trên bản nháp thay vì đợi chạy thật mới vỡ lẽ.

> **Tóm gọn 1 câu:** Type-safety v22 = `?.` narrow đúng kiểu + trả `undefined` như JS + nhiều pattern binding lạ bị compile-time hóa thành lỗi.

## Vấn đề giải quyết

Mục này giải thích các hành vi lỏng cũ gây hại gì.

| Hành vi cũ | Hệ quả | v22 sửa |
|---|---|---|
| Template dùng `a?.b` nhưng checker vẫn đòi null-check thủ công | Diagnostic nhiễu, dev bóp `!` hoặc `as` | `allow safe navigation to correctly narrow down nullables` |
| `a?.b` cho ra `null` kiểu cũ, lệch JS thuần | So sánh `=== undefined` sai, code khó đoán | `Angular expressions with optional chaining returns undefined` (+ migration `$safeNavigationMigration()`) |
| `data-foo="x"` bind nhầm vào input/output trùng tên | Bug im lặng, khó trace | `data-` attributes không còn bind inputs/outputs |
| Hai directive/component khai báo cùng input/output | Resolution bất định | Throw khi trùng input/output/model |
| `in` trong template expression | Gây nhầm với syntax khác | Throw |

> **Cách đọc bảng này:** hàng nào cột phải cũng có mô tả `v22 sửa` — tức mọi "lỗ hổng type-safety" ở cột giữa đều đã có câu trả lời cụ thể.

Hậu quả chung của codebase cũ: lỗi kiểu nằm lại runtime. Mục tiêu của đợt siết này là đẩy hết chúng về compile-time.

> **Tóm gọn 1 câu:** Mỗi dòng bảng trên là một "lỗ hổng type-safety" — v22 chốt tất cả về phía compile-time, đổi lại một số project cũ sẽ thấy lỗi mới xuất hiện.

## Cú pháp

Mục này trích code thật từ `examples/` của demo.

### Safe-navigation narrowing

> 📄 **Code ví dụ:** [`examples/01-safe-navigation-narrowing.ts`](examples/01-safe-navigation-narrowing.ts)

- `@if (user()?.address?.city)` rồi dùng lại biểu thức trong `<span>` — v22 narrow đúng nullable, không còn báo "possibly undefined".

Trước v22, dòng `<span>` trong `@if` vẫn có thể bị báo "possibly undefined"; nay checker hiểu branch guard.

### Optional chaining trả `undefined`

> 📄 **Code ví dụ:** [`examples/02-optional-chaining-tra-undefined.ts`](examples/02-optional-chaining-tra-undefined.ts)

- `{{ user()?.name }}` — v22 trả `undefined` khi short-circuit, đúng như JS thuần thay vì `null` kiểu cũ.

> ⚠️ Code cũ so `x === null` sau optional chaining sẽ **sai** — dùng `== null` hoặc `x === undefined`/falsy check.

### Diagnostics mới — van an toàn khi nhiễu

> 📄 **Code ví dụ:** [`examples/03-diagnostics-moi-sau-khi-len-v22.ts`](examples/03-diagnostics-moi-sau-khi-len-v22.ts)

Hai extended diagnostics `nullishCoalescingNotNullable` và `optionalChainNotNullable` có thể bắn hàng loạt trên project cũ (đó là lý do migration `strict-safe-navigation-narrow` tồn tại). Muốn tắt tạm, thêm khối `extendedDiagnostics` vào `angularCompilerOptions` trong `tsconfig.json`:

> 📄 **Code ví dụ:** [`examples/05-tsconfig-suppress-extended-diagnostics.jsonc`](examples/05-tsconfig-suppress-extended-diagnostics.jsonc)

### Bindings bị siết (breaking cần biết)

> 📄 **Code ví dụ:** [`examples/04-bindings-bi-siet-breaking-can-biet.ts`](examples/04-bindings-bi-siet-breaking-can-biet.ts)

- Ba pattern trước v22 "lỡ" chạy được, nay thành lỗi compile: bind `[data-foo]`, inputs/outputs trùng nhau giữa hai directive/component (NG8023 cho selectors trùng), và `in` trong template expression.

> **Tóm gọn 1 câu:** Không có cú pháp mới để học — chỉ có các pattern cũ bỗng thành lỗi; van an toàn nằm ở `extendedDiagnostics: suppress` trong tsconfig.

## Flow — chuyện gì xảy ra khi upgrade

Mục này mô tả trình tự `ng update @angular/core@22` chạm vào type-safety.

- Bốn bước: chạy `ng update` (migration `strict-templates-default` ghi `false` nếu project chưa đặt, `strict-safe-navigation-narrow` tắt tạm 2 extended diagnostics, `safe-optional-chaining` wrap bằng `$safeNavigationMigration()`) → build thử lộ code dựa hành vi cũ → xóa dần `false`/suppress và sửa → về dài hạn mỗi diagnostic né được là một bug runtime không có ngày mai.

> 📄 **Kịch bản:** [`examples/07-kich-ban-4-buoc-sau-ng-update.txt`](examples/07-kich-ban-4-buoc-sau-ng-update.txt)

> **Tóm gọn 1 câu:** ng update cố tình "hạ tốc độ" cho bạn (viết false/suppress) — việc của bạn là bật lại từng cái và sửa, thay vì sống chung mãi với tắt.

## Cải thiện type-safety — bảng đối chiếu changelog

Mục này khớp từng thay đổi cảm nhận được với dòng changelog tương ứng. Đọc để tự verify khi cần tranh luận.

| Tính năng | Dòng changelog v22.0.0 |
|---------|-------|
| Safe navigation narrowing | `allow safe navigation to correctly narrow down nullables` |
| Optional chaining `undefined` | `Angular expressions with optional chaining returns undefined` |
| Duplicate selectors NG8023 | diagnostic compile-time mới |
| `data-` / trùng IO / `in` / for invalid | throw/validate chặt hơn ở bindings |
| strictTemplates mặc định | docs compiler-options ghi `Default is true`; migration `strict-templates-default` bảo vệ project cũ |

> **Cách đọc bảng này:** cột Tính năng là thay đổi bạn cảm nhận, cột changelog trích nguyên văn để đối chiếu release notes chính thức.

> **Tóm gọn 1 câu:** Mọi gạch trong bảng đều có xuất xứ changelog/docs — không có mục nào "truyền miệng".

## Khi nào đáng lưu ý nhất?

Mục này lọc theo kiểu codebase — đọc để ước lượng công việc sau upgrade.

**Sẽ "đau" nếu project của bạn:**
- Bật sẵn `strictTemplates` — narrowing mới có thể lộ lỗi cũ chưa từng quét
- Dùng `?.` rồi so `=== null` — đổi nghĩa thành `undefined`
- Bind input qua `data-*` tình cờ — nay không còn hoạt động
- Có nhiều directive trùng input/output — throw compile

**Ít ảnh hưởng nếu:** code sạch, signals + typed inputs, chưa từng dựa vào binding lạ.

> **Tóm gọn 1 câu:** Đây là nhóm thay đổi "nợ cũ lộ diện" — chuẩn bị tinh thần một đợt sửa lỗi biên dịch, không phải viết lại tính năng.

## Lưu ý (pitfalls)

1. **Đừng xóa suppress rồi bỏ luôn diagnostics** — mục tiêu là sửa code, không phải tắt đèn vì chói.
2. **`$safeNavigationMigration()` là tạm thời**: migration gắn wrapper để bảo toàn nghĩa cũ; hãy bỏ dần khi đã sửa biểu thức.
3. **Exhaustiveness của `@switch` (`@default never;`) không phải của v22.0**: nó là tính năng **v21.2** ("Exhaustive checks for switch blocks") — v22.0 chỉ thêm `Allow other expression for exhaustive typechecking` và các bản patch whitespace. Đừng ghi nhầm nguồn khi cite.
4. **Chú ý lỗi whitespace**: v22.1.0 sửa `permissive whitespace parsing in default never blocks` — nếu gặp lỗi parse quanh `@default never`, nâng bản.

> **Tóm gọn 1 câu:** Tắt diagnostics chỉ là liều giảm đau; và nhớ lịch phân nửa tính năng "type-safety" thực ra bắt đầu từ v21.2.

## Reference

- [Angular v22.0.0 changelog — compiler/compiler-cli entries](https://github.com/angular/angular/releases/tag/v22.0.0)
- [Angular compiler options — strictTemplates](https://angular.dev/reference/configs/angular-compiler-options)
- [Troubleshooting template type errors](https://angular.dev/guide/templates/type-checking)
- [Error encyclopedia — NG8023](https://angular.dev/reference/errors/NG8023)
- [Angular 22 Announcement — blog.angular.dev](https://blog.angular.dev/announcing-angular-v22-c52bb83a4664)
