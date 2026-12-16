# 2. Zoneless là Default (Angular 21)

## Zoneless là gì?

Mục này chốt thông tin quan trọng nhất: từ v21, ứng dụng **mới** tạo bằng `ng new` chạy zoneless mặc định — không Zone.js, không cần khai báo gì thêm.

**Zoneless change detection** là cơ chế Angular cập nhật UI **không dựa vào Zone.js**: thay vì "nghe lỏm" mọi async operation, Angular chỉ vẽ lại khi có tín hiệu chủ động — signal thay đổi, `markForCheck()`, event binding, hoặc các scheduler mà framework tự quản.

Timeline đã dẫn tới mặc định này:

| Mốc | Trạng thái zoneless |
|---|---|
| v18 | Ra mắt **experimental** |
| v20 → 20.2 | **Developer preview → stable** |
| **v21** | **Default cho ứng dụng mới** — zone.js không còn trong project scaffold |

Ví von: Zone.js như tổng đài trực chặn mọi cuộc gọi (API của browser) để báo "có gì đó vừa xảy ra, quét lại cả app đi!"; zoneless cúp luôn tổng đài, chỉ ai thực sự đổi (signal) mới nhắn tin "vẽ lại chỗ tôi".

> **Tóm gọn 1 câu:** Từ v21, `ng new` sinh project zoneless sẵn — Zone.js chính thức rời khỏi "cấu hình mặc định" của Angular, còn `provideZonelessChangeDetection()` không cần viết nữa vì đó đã là hành vi nền.

## Vấn đề giải quyết

Mục này nêu lý do Angular bỏ Zone.js khỏi mặc định.

Zone.js tiện vì "autoEverything", nhưng cái giá rất thật:

| Zone.js | Zoneless |
|---|---|
| Monkey-patch mọi browser API (timer, fetch, event...) | Không patch gì — code chạy đúng tốc độ native |
| Mỗi async op đều kích change detection toàn cây | Change detection chạy theo tín hiệu chính xác (signals) |
| Khó đoán UI update lúc nào ("sao chưa đổi? / sao đổi dư?") | Chủ động: state đổi → notify → vẽ lại |
| Bundle zone.js + overhead runtime | Bỏ được cả hai |
| Test cần `fakeAsync`/`tick` đặc thù | Test chờ `await fixture.whenStable()` tự nhiên hơn |

Ba động lực chiến lược:

1. **Performance** — bundle nhẹ hơn, không chi phí patching, CD targeted.
2. **Signals-first** — Signal system đã đủ để Angular biết state đổi lúc nào; Zone.js trở thành dư.
3. **Predictability** — hành vi update giải thích được từng dòng.

> **Tóm gọn 1 câu:** Zoneless = cúp tổng đài Zone.js, chuyển sang "nhắn tin trực tiếp" qua signals — nhẹ hơn, nhanh hơn, và đoán được UI đổi lúc nào.

## Cú pháp

Mục này cho thấy cấu hình thực tế của project zoneless — ngắn đến mức gần như không có gì.

### Project mới (Angular 21+) — mặc định sẵn

> 📄 **Code ví dụ:** [`examples/01-project-moi-angular-21.sh`](examples/01-project-moi-angular-21.sh)

`ng new my-app` là đủ: `polyfills` không còn `zone.js`, `app.config.ts` **không** chứa provider change-detection nào.

### Project cũ trước v21 — Zone.js là mặc định

> 📄 **Code ví dụ:** [`examples/03-truoc-angular-21-zone-js-la-default.ts`](examples/03-truoc-angular-21-zone-js-la-default.ts)
> 📄 **Code ví dụ:** [`examples/04-truoc-angular-21-zone-js-la-default.ts`](examples/04-truoc-angular-21-zone-js-la-default.ts)

`main.ts` bootstrap `bootstrapApplication(AppComponent, appConfig)` — và zone chạy ngầm từ `polyfills`.

### Sau v21 — app cũ muốn GIỮ zone thì phải khai báo tường minh

> 📄 **Code ví dụ:** [`examples/05-sau-angular-21-zoneless-la-default.ts`](examples/05-sau-angular-21-zoneless-la-default.ts)
> 📄 **Code ví dụ:** [`examples/06-sau-angular-21-zoneless-la-default.ts`](examples/06-sau-angular-21-zoneless-la-default.ts)

> ⚠️ **Đính chính về file 06:** tài liệu cũ của folder này dán nhãn file 06 là "zoneless: dùng `provideZoneChangeDetection()`" — ngược mất rồi. Đúng ra: file 06 minh họa cấu hình **giữ Zone.js tường minh** sau khi upgrade — vì breaking change của v21 ghi rõ "*Angular no longer provides a change detection scheduler for ZoneJS-based change detection by default. Add `provideZoneChangeDetection`... This provider addition will be covered by an automated migration*". Nói cách khác, `ng update` tự **thêm** `provideZoneChangeDetection()` vào app nào còn phụ thuộc zone để app đó không vỡ; app zoneless thật sự thì **không có dòng nào cả** (như project mới ở examples/01). `main.ts` (file 05) giữ nguyên — điểm khác biệt nằm ở providers, không ở bootstrap.

### Migration project hiện có

- Câu lệnh: `ng update @angular/cli @angular/core`.

> 📄 **Code ví dụ:** [`examples/02-migrate-project-hien-co.sh`](examples/02-migrate-project-hien-co.sh)

- Migration của `@angular/core` xử lý bootstrap options cũ (`ngZone: 'noop'`, `ngZoneEventCoalescing`...) thành provider tường minh.
- Muốn migrate **sang** zoneless có kế hoạch: MCP server của Angular cung cấp tool **`onpush_zoneless_migration`** (đã stable từ v21) — phân tích code và đưa lộ trình chuyển từng component sang `OnPush` + zoneless.

> **Tóm gọn 1 câu:** Project mới = không viết gì; project cũ = `ng update` giữ hành vi zone bằng cách thêm `provideZoneChangeDetection()`, còn muốn sang zoneless thì dùng tool `onpush_zoneless_migration` để dọn từng bước.

## Cách hoạt động chi tiết

Mục này đối chiếu luồng update UI: ai trigger ai, trước và sau khi cúp Zone.js.

### Luồng Zone.js (trước v21)

- Mọi callback async (click, setTimeout, fetch...) đều qua monkey-patch của Zone.js; microtask queue "rỗng" ⇒ `NgZone.onMicrotaskEmpty` ⇒ change detection quét cả cây component — kể cả state đổi "ngầm" ngoài signal cũng được hưởng CD may mắn này.

> 📄 **Sơ đồ:** [`examples/07-luong-zone-js-truoc-v21.txt`](examples/07-luong-zone-js-truoc-v21.txt)

### Luồng Zoneless (v21 mặc định)

- Signal đổi → notify consumer → component liên quan bị đánh dấu dirty → scheduler gom batch → CD đúng nhánh cây dirty, UI vẽ lại targeted. Event binding/output()/async pipe tự notify; ngược lại timeout/fetch gọi tay ngoài bindings mà không đụng signal hay markForCheck thì Angular không biết gì — UI đứng yên, điểm gãy kinh điển khi migrate.

> 📄 **Sơ đồ:** [`examples/08-luong-zoneless-v21-mac-dinh.txt`](examples/08-luong-zoneless-v21-mac-dinh.txt)

### Trong test component

- Trước (zone): `fixture.detectChanges()` rồi assert. Sau (zoneless): thêm `await fixture.whenStable()` — schematic của CLI tự chèn vào spec của app zoneless.

> 📄 **Sơ đồ:** [`examples/09-trong-test-component-truoc-va-sau.txt`](examples/09-trong-test-component-truoc-va-sau.txt)

> **Tóm gọn 1 câu:** Zone.js quơ đũa cả cây app mỗi khi microtask rỗng; zoneless chỉ vẽ đúng nhánh nào có signal/binding thực sự đổi — ai sửa state người đó "bấm chuông".

## Khi nào cần gì?

Mục này là checklist ra quyết định cho project hiện có.

**Project mới** → mặc định zoneless, khỏi chọn.

**Project cũ sẵn sàng sang zoneless khi:**

- State management chủ yếu là **signals** (`signal()`, `computed()`, `input()`, `output()`, `model()`)
- Template dùng control flow/binding hiện đại, async data qua signal hoặc pipe tự notify
- Không (hoặc ít) dùng `NgZone.run()`, mutation object "ngầm" ngoài signal
- Sẵn sàng test lại toàn bộ UI flow (đây là phần tốn công nhất)

**Project cũ chưa sẵn sàng** → để `ng update` thêm `provideZoneChangeDetection()` là xong, app giữ nguyên hành vi; migrate zoneless sau, từng phần, bằng `onpush_zoneless_migration`.

> **Tóm gọn 1 câu:** Đủ điều kiện signals-heavy thì sang zoneless; chưa đủ thì chấp nhận `provideZoneChangeDetection()` mà migration thêm hộ — không bị ép đổi trong một đêm.

## Lưu ý khi dùng (pitfalls + version note)

1. **Async "ngầm" không còn tự kích CD** — `setTimeout(() => this.label = 'x')` gán vào biến thường sẽ KHÔNG update UI ở zoneless; đổi sang `signal().set()` hoặc gọi `markForCheck()`.
2. **`ng update` tự thêm `provideZoneChangeDetection()` cho app phụ thuộc zone** — đừng hoảng khi thấy provider này xuất hiện sau upgrade; xóa nó là một quyết định migrate riêng (chạy `onpush_zoneless_migration` trước khi xóa).
3. **Component test cần `await fixture.whenStable()`** trước assert — pattern quen `detectChanges()` đơn thuần có thể đọc state giữa chừng.
4. **Zoneless stable từ v20 (bản 20.2)**, v21 chỉ đổi **default**; không có breaking change nào với API `provideZonelessChangeDetection()` — nó trở nên thừa cho app mới chứ không bị xóa.

> **Tóm gọn 1 câu:** Sống với zoneless: mọi state đổi phải đi qua signal/markForCheck, test thêm `whenStable`, và nhớ provider zone sau `ng update` là "van an toàn", không phải bắt buộc.

## Reference

- [Zoneless guide — angular.dev](https://angular.dev/guide/zoneless)
- [Announcing Angular v21 — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
- [Release notes 21.0.0 — GitHub](https://github.com/angular/angular/releases/tag/21.0.0)
- [Angular 20.2 — Zoneless Stable — angular.love](https://angular.love/angular-20-2-the-recent-changes)
- [Angular MCP server — angular.dev](https://angular.dev/ai/mcp)
- [What is new in Angular 21.0 — blog.ninja-squad.com](https://blog.ninja-squad.com/2025-11-20/what-is-new-angular-21.0/)
