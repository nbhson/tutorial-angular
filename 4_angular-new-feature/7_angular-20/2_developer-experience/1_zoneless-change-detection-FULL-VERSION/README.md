# 1. Zoneless Change Detection (v20 Developer Preview — đã hiệu chỉnh)

> Đính chính: API đúng là **`provideZonelessChangeDetection()`**
> (KHÔNG có `provideExperimentalZonelessChangeDetection`).
> v20 là **Developer Preview** + thêm **`provideBrowserGlobalErrorListeners()`** (#60704);
> stable 20.2, default 21.

## API đúng

Mục này nêu API zoneless đúng chuẩn từ v20: `provideZonelessChangeDetection()` (developer preview, stable 20.2, default từ v21).

> 📄 **Code ví dụ:** [`examples/01-api-ung.ts`](examples/01-api-ung.ts)

> **Tóm gọn 1 câu:** Zoneless = tháo Zone.js khỏi app, đổi sang cơ chế "ai thay đổi signal thì ai được vẽ lại" — nhẹ hơn và chính xác hơn.

## Tại sao cần feature này?

Mục này nói về lý do zoneless ra đời: Zone.js đắt đỏ thế nào và Signals thay nó bằng cách nào.

Zone.js là dependency lớn trong Angular, gây ra nhiều vấn đề:

| Vấn đề | Giải thích |
|---|---|
| **Bundle size** | Zone.js chiếm ~35KB gzipped |
| **Performance** | Zone.js patch mọi async operation |
| **Memory overhead** | Zone.js giữ reference cho mỗi task |
| **Third-party compatibility** | Một số libraries không hoạt động tốt với Zone.js |

> **Cách đọc bảng này:** mỗi dòng là một "khoản chi phí" Zone.js buộc app phải trả; đọc để thấy zoneless không phải mốt mới mà là cách cắt bớt gánh nặng này.

Hãy hình dung Zone.js như một bảo vệ đứng canh MỌI cửa ra vào của toà nhà, mỗi lượt ai ra vào đều ghi sổ rồi báo cáo lại tổng đài — tổng đài khi đó quét kiểm tra toàn bộ toà nhà. Zoneless bỏ bảo vệ đi: mỗi căn phòng (component) tự gắn cờ khi có việc, và tổng đài chỉ ghé đúng những phòng có cờ.

Signals thay thế Zone.js bằng cách:
- Component tự báo cáo thay đổi qua `signal()` 
- Angular chỉ re-render component có signal thay đổi
- Không cần patch async operations

## Ví dụ thực tế

Mục này gom các snippet zoneless thật — setup `main.ts`, component signals, effects, HTTP `resource()`. Đọc để thấy app zoneless cần gì.

### 1. Basic Setup (`main.ts`) — đúng

> 📄 **Code ví dụ:** [`examples/02-1-basic-setup-main-ts-ung.ts`](examples/02-1-basic-setup-main-ts-ung.ts)

### 2. Component với Signals

> 📄 **Code ví dụ:** [`examples/03-2-component-voi-signals.ts`](examples/03-2-component-voi-signals.ts)

### 3. Component với Effects

> 📄 **Code ví dụ:** [`examples/04-3-component-voi-effects.ts`](examples/04-3-component-voi-effects.ts)

### 4. HTTP Data Fetching — `resource()` vẫn experimental trong v20

> 📄 **Code ví dụ:** [`examples/05-4-http-data-fetching-resource-van-experimental-trong.ts`](examples/05-4-http-data-fetching-resource-van-experimental-trong.ts)

## Trạng thái version

Mục này đóng "tem trạng thái" cho zoneless theo mốc phát hành. Đọc nhanh để biết version của bạn ở giai đoạn nào.

| v20 | 20.2 | 21 |
|---|---|---|
| Developer Preview + `provideBrowserGlobalErrorListeners` (#60704) | Stable | Default |

> **Cách đọc bảng này:** đọc ngang theo thời gian — v20 còn preview, 20.2 stable, v21 thành mặc định; giúp bạn biết ở version của mình nên dùng thận trọng hay dùng tự nhiên.

## So sánh trước và sau Angular 20

Mục này đối chiếu flow change detection kiểu Zone (quét toàn bộ) với kiểu Zoneless (quét đúng chỗ) — phần "Flow chi tiết" bên dưới vẽ lại từng bước.

### Trước Angular 20 (Zone-based)

> 📄 **Code ví dụ:** [`examples/06-truoc-angular-20-zone-based.ts`](examples/06-truoc-angular-20-zone-based.ts)

### Sau Angular 20 (Zoneless)

> 📄 **Code ví dụ:** [`examples/07-sau-angular-20-zoneless.ts`](examples/07-sau-angular-20-zoneless.ts)

**Lợi ích:**
- ✅ Bundle size giảm ~35KB gzipped
- ✅ Faster initial render
- ✅ Better performance
- ✅ Deterministic rendering
- ✅ Easier debugging

## Flow chi tiết

Mục này vẽ lại hai luồng change detection — Zone quét toàn cây vs Zoneless quét đúng nhánh bị ảnh hưởng. Đọc để thấy vì sao zoneless rẻ hơn.

### Zone-based (trước)

- Sơ đồ ASCII: Zone.js patch event handler rồi trigger change detection quét toàn bộ components.

> 📄 **Sơ đồ:** [`examples/12-flow-zone-based.txt`](examples/12-flow-zone-based.txt)

### Zoneless (sau)

- Sơ đồ ASCII: `signal.update()` → Angular chỉ check các components bị ảnh hưởng.

> 📄 **Sơ đồ:** [`examples/13-flow-zoneless.txt`](examples/13-flow-zoneless.txt)

## Signal API Reference

Mục này liệt kê nhanh các signal primitive cần thành thạo khi chạy zoneless. Đọc như tra cứu, ví dụ nằm trong `examples/`.

### `signal()`

> 📄 **Code ví dụ:** [`examples/08-signal.ts`](examples/08-signal.ts)

### `computed()`

> 📄 **Code ví dụ:** [`examples/09-computed.ts`](examples/09-computed.ts)

### `effect()`

> 📄 **Code ví dụ:** [`examples/10-effect.ts`](examples/10-effect.ts)

### `resource()` — experimental trong v20

> 📄 **Code ví dụ:** [`examples/11-resource-experimental-trong-v20.ts`](examples/11-resource-experimental-trong-v20.ts)

## Best practices

1. **Dùng `signal()`** thay thế component properties
2. **Dùng `computed()`** thay thế getters
3. **Dùng `effect()`** thay thế subscriptions
4. **Migrate dần** — Zoneless hoạt động song song với Zone.js
5. **Test thoroughly** — Signal rendering deterministic hơn

> **Tóm gọn 1 câu:** Zoneless = bỏ bảo vệ ghi sổ, mỗi phòng tự gắn cờ khi có việc — app nhẹ 35KB, render đúng chỗ cần, migrate dần được song song với Zone.js.

## Chạy thử

Mục này hướng dẫn xem zoneless hoạt động. **Lưu ý:** dù tên là `...-FULL-VERSION`, folder này **chỉ chứa `examples/` + `README.md`, không có `package.json`** — không `ng serve` trực tiếp được. Hãy chép code trong `examples/` vào một project Angular 20, gọi `provideZonelessChangeDetection()` lúc bootstrap và bỏ `zone.js` khỏi polyfills để chạy zoneless.

- Lệnh chạy: tạo project Angular 20, chép snippet từ `examples/` vào (bật `provideZonelessChangeDetection()`, gỡ `zone.js`) rồi `ng serve`.

> 📄 **Code ví dụ:** [`examples/14-chay-thu.sh`](examples/14-chay-thu.sh)

> **Tóm gọn 1 câu:** "FULL-VERSION" chỉ nghĩa là bộ examples đầy đủ, không phải project chạy được — folder không có `package.json`, phải chép code vào project Angular 20 rồi bật `provideZonelessChangeDetection()` và gỡ `zone.js`.

## Reference URL chính thức

- [Announcing Angular v20 — blog chính thức](https://blog.angular.dev/announcing-angular-v20-b5c9c06cf301)
- [Zoneless change detection — Angular guide](https://angular.dev/guide/zoneless)
- [`provideZonelessChangeDetection` — Angular API](https://angular.dev/api/core/provideZonelessChangeDetection)
- [`provideBrowserGlobalErrorListeners` PR #60704](https://github.com/angular/angular/pull/60704)
