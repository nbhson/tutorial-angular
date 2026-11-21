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

### 1. Basic Setup (`main.ts`) — đúng

> 📄 **Code ví dụ:** [`examples/02-1-basic-setup-main-ts-ung.ts`](examples/02-1-basic-setup-main-ts-ung.ts)

### 2. Component với Signals

> 📄 **Code ví dụ:** [`examples/03-2-component-voi-signals.ts`](examples/03-2-component-voi-signals.ts)

### 3. Component với Effects

> 📄 **Code ví dụ:** [`examples/04-3-component-voi-effects.ts`](examples/04-3-component-voi-effects.ts)

### 4. HTTP Data Fetching — `resource()` vẫn experimental trong v20

> 📄 **Code ví dụ:** [`examples/05-4-http-data-fetching-resource-van-experimental-trong.ts`](examples/05-4-http-data-fetching-resource-van-experimental-trong.ts)

## Trạng thái version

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

### Zone-based (trước)

```
User click button
        │
        ▼
Zone.js patch event handler
        │
        ▼
Zone.js detect async operation
        │
        ▼
Zone.js trigger change detection
        │
        ▼
Angular check ALL components
        │
        ▼
Re-render changed components
```

### Zoneless (sau)

```
User click button
        │
        ▼
Signal.update() called
        │
        ▼
Angular check ONLY affected components
        │
        ▼
Re-render specific components
```

## Signal API Reference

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

Mục này hướng dẫn chạy demo zoneless.

```bash
cd 4_angular-new-feature/7_angular-20/2_developer-experience/1_zoneless-change-detection
npm install
ng serve