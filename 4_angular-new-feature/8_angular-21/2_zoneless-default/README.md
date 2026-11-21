# 2. Zoneless là Default (Angular 21)

## Tổng quan

Mục này chốt thông tin quan trọng nhất: v21 biến zoneless từ "tùy chọn" thành "mặc định" cho project mới.

Angular 21 đưa **Zoneless change detection** trở thành **default cho ứng dụng mới**. Trước đó, zoneless đã ổn định từ Angular 20.2. Từ Angular 21, mọi project mới tạo bằng `ng new` sẽ mặc định dùng zoneless, và Angular team đã chuẩn bị schematics để migrate project hiện có.

> **Tóm gọn 1 câu:** Từ v21, `ng new` sinh project zoneless sẵn — Zone.js chính thức rời khỏi "cấu hình mặc định" của Angular.

## Zoneless là gì?

Mục này giải thích bản chất zoneless. Ví von: Zone.js như người gác máy chặn mọi cuộc gọi (browser API) để báo Angular "có gì đó vừa xảy ra"; zoneless thì cúp luôn tổng đài, chỉ có signal trực tiếp nhắn tin "đổi rồi, vẽ lại đi!".

Zoneless là cơ chế change detection **không sử dụng Zone.js**. Thay vào đó, Angular dựa vào **Signals** để theo dõi thay đổi state và tự động cập nhật UI.

| Zone.js (trước) | Zoneless (sau) |
|---|---|
| Monkey-patching browser APIs | Không patch browser APIs |
| Theo dõi async operations tự động | Developer chủ động update signals |
| Change detection toàn app | Change detection targeted |
| Larger bundle size | Bundle size nhỏ hơn |

> **Cách đọc bảng này:** đọc theo từng dòng đối chiếu — mỗi hàng là một khía cạnh (cách theo dõi, phạm vi vẽ lại, kích thước bundle) so sánh trước và sau khi bỏ Zone.js.

> **Tóm gọn 1 câu:** Zoneless = cúp tổng đài Zone.js, chuyển sang hệ thống "nhắn tin trực tiếp" qua signals — ít code can thiệp, vẽ lại đúng chỗ, bundle nhẹ hơn.

## Tại sao cần zoneless mặc định?

Mục này nêu 3 lý do Angular team đẩy zoneless lên default.

1. **Performance**: Không cần Zone.js nên bundle nhỏ hơn và change detection nhanh hơn
2. **Signals-first**: Align với hướng phát triển của Angular — Signals là core primitive
3. **Predictability**: Developer chủ động control khi nào UI update, ít surprise hơn

> **Tóm gọn 1 câu:** Ba lý do gói gọn: nhẹ hơn (performance), đúng hướng (signals-first), và đoán được (predictability).

## Setup

Hai đường setup dưới đây: project mới thì có sẵn, project cũ thì chạy migration schematic.

### Project Mới (Angular 21+)

> 📄 **Code ví dụ:** [`examples/01-project-moi-angular-21.sh`](examples/01-project-moi-angular-21.sh)

### Migrate Project Hiện Có

> 📄 **Code ví dụ:** [`examples/02-migrate-project-hien-co.sh`](examples/02-migrate-project-hien-co.sh)

> ℹ️ Migration `onpush_zoneless_migration` (MCP/lschematics) hỗ trợ chuyển các component sang `OnPush` + zoneless. Tên schematic có thể khác nhau theo version CLI — chạy `ng update` để CLI gợi ý lệnh đúng cho project của bạn.

> **Tóm gọn 1 câu:** Project mới khỏi cần làm gì; project cũ chạy migration schematic (để `ng update` chỉ đường) là lên tàu zoneless.

## So sánh trước và sau Angular 21

Bốn đoạn code dưới đây đối chiếu project có Zone.js và project zoneless — xem điểm khác nằm ở providers và cách update state.

### Trước Angular 21 — Zone.js là Default

> 📄 **Code ví dụ:** [`examples/03-truoc-angular-21-zone-js-la-default.ts`](examples/03-truoc-angular-21-zone-js-la-default.ts)

> 📄 **Code ví dụ:** [`examples/04-truoc-angular-21-zone-js-la-default.ts`](examples/04-truoc-angular-21-zone-js-la-default.ts)

### Sau Angular 21 — Zoneless là Default

> 📄 **Code ví dụ:** [`examples/05-sau-angular-21-zoneless-la-default.ts`](examples/05-sau-angular-21-zoneless-la-default.ts)

> 📄 **Code ví dụ:** [`examples/06-sau-angular-21-zoneless-la-default.ts`](examples/06-sau-angular-21-zoneless-la-default.ts)

## Khi nào cần Loại Zone.js?

Mục này là checklist các điều kiện để project "sẵn sàng" bỏ Zone.js — đọc trước khi migrate.

- **Dùng Signals** cho state management → zoneless hoạt động tự nhiên
- **Sử dụng `input()`, `output()`, `model()`** → reactive primitives
- **Async pipes trong template** → tự động detect với signals
- **Không dùng `NgZone.run()`** anywhere → migrate trước

> **Tóm gọn 1 câu:** Đủ 4 điều kiện trên — signals mọi nơi, không còn `NgZone.run()` — là project của bạn sẵn sàng cúp Zone.js.

## Best Practices

Mục này là 4 quy tắc để sống hòa hợp với zoneless, đặc biệt khi migrate production apps.

1. **Dùng Signals** — Zoneless hoạt động tốt nhất với Signals
2. **Tránh `zone.js`-dependent patterns** — như `setTimeout` directly trong component
3. **Test kỹ** trước khi migrate production apps
4. **Đọc migration guide** từ Angular team

> **Tóm gọn 1 câu:** Sống cùng zoneless: viết signals mọi nơi, né pattern phụ thuộc Zone.js, và test kỹ trước khi đưa production lên tàu.

## Tham khảo

- [Angular 20.2 — Zoneless Stable](https://angular.love/angular-20-2-the-recent-changes)
- [Angular Signals](https://angular.love/angular-signals-a-new-feature-in-angular-16)
- [Angular 21 Announcement](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)