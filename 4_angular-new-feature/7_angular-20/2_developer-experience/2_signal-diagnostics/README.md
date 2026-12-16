# 2. Signal Diagnostics (đã hiệu chỉnh — KHÔNG có `.debug` public API)

> Đính chính toàn file: **KHÔNG có `signal.debug` / `computed.debug` public API**.
> Feature thật quanh v20 là **Angular DevTools hiển thị signals graph**
> + **`provideCheckNoChangesConfig()`** (#60906, cấu hình check-no-changes)
> + cảnh báo circular dependency / error message cải thiện.
> Mọi ví dụ `count.debug` trước đây là **invented**.

## Feature thật

Mục này nêu rõ những gì v20 thực sự có quanh signal debugging (DevTools graph, `provideCheckNoChangesConfig`) — và những gì KHÔNG tồn tại (`.debug`).

> 📄 **Code ví dụ:** [`examples/01-feature-that.ts`](examples/01-feature-that.ts)

> 📄 **Code ví dụ:** [`examples/02-feature-that.ts`](examples/02-feature-that.ts)

> **Tóm gọn 1 câu:** Không có `.debug()` — công cụ debug signal thật sự của v20 là Angular DevTools + `provideCheckNoChangesConfig()`.

## Tại sao vẫn cần `effect()`?

Mục này tách bạch `effect()` (chạy lúc runtime) với DevTools inspect (chỉ lúc dev) — vì nhiều người nhầm có debug rồi thì bỏ effect. Đọc để khỏi nhầm.

| | `effect()` (runtime) | DevTools inspect (dev-time) |
|---|---|---|
| **Mục đích** | Thực thi side effects khi signal thay đổi | Xem trạng thái/dependency graph |
| **Chạy khi nào** | Tự động khi dependency thay đổi | Khi bạn mở DevTools |
| **Production?** | Có | Không |

> **Cách đọc bảng này:** so hai cột để thấy `effect()` và DevTools không thay thế nhau — một cái hành động lúc app chạy, một cái chỉ soi lúc bạn mở trình duyệt.

## Tại sao cần feature này?

Mục này kể về những "ca khó hiểu" kinh điển khi làm việc với Signals — lý do cần công cụ diagnostics.

Khi làm việc với Signals, developer thường gặp các vấn đề:

| Vấn đề | Giải thích |
|---|---|
| **Signal không update** | Không biết tại sao signal không thay đổi |
| **Component không re-render** | Không biết signal nào đang liên kết |
| **Computed stale** | Không biết dependency chain |
| **Circular dependency** | Signals tham chiếu lẫn nhau |

> **Cách đọc bảng này:** mỗi dòng là một tình huống signal "bướng bỉnh"; Signal Diagnostics là đèn pin soi vào từng tình huống này để tìm nguyên nhân.

Ví von: debug signal không update giống như truy tìm đường ống nước bị nghẹt — bạn cần sơ đồ hệ thống (dependency graph) chứ không phải mò từng khớp nối bằng tay. Signal Diagnostics cung cấp chính cái sơ đồ đó:
- **Debug metadata** cho mỗi signal
- **Dependency graph** visualization
- **Change tracking** logs
- **Error messages** rõ ràng hơn

## Ví dụ thực tế

Mục này gom snippet debug **đúng** (không có `.debug`) — effect + DevTools, component, template, phát hiện circular dependency. Đọc để áp dụng cách thật.

### 1. Debug đúng: effect + DevTools (thay cho `.debug`)

> 📄 **Code ví dụ:** [`examples/03-1-debug-ung-effect-devtools-thay-cho-debug.ts`](examples/03-1-debug-ung-effect-devtools-thay-cho-debug.ts)

### 2. Component Debug đúng

> 📄 **Code ví dụ:** [`examples/04-2-component-debug-ung.ts`](examples/04-2-component-debug-ung.ts)

### 3. Template Debug

> 📄 **Code ví dụ:** [`examples/05-3-template-debug.html`](examples/05-3-template-debug.html)

### 4. Circular Dependency Detection

> 📄 **Code ví dụ:** [`examples/06-4-circular-dependency-detection.ts`](examples/06-4-circular-dependency-detection.ts)

## So sánh trước và sau Angular 20

Mục này đối chiếu cách debug signal trước và sau — nhấn mạnh cái "sau" là DevTools/effect/config, không phải `.debug`. Đọc để thấy công cụ thật.

### Trước Angular 20

> 📄 **Code ví dụ:** [`examples/07-truoc-angular-20.ts`](examples/07-truoc-angular-20.ts)

### Sau (đúng): DevTools + effect + `provideCheckNoChangesConfig()` (#60906)

> 📄 **Code ví dụ:** [`examples/08-sau-ung-devtools-effect-providechecknochangesconfig-60906.ts`](examples/08-sau-ung-devtools-effect-providechecknochangesconfig-60906.ts)

**Lợi ích (thật):**
- ✅ Inspect signals trong Angular DevTools
- ✅ `provideCheckNoChangesConfig()` (#60906)
- ✅ Detect circular dependencies (warning thật)
- ✅ Better error messages
- ✅ DevTools integration

## `effect()` vs inspect — phân biệt đúng

Mục này trả lời câu hỏi "có debug rồi thì effect còn nghĩa không?". Đọc để nắm ranh giới runtime logic vs dev tool.

> **Câu hỏi thường gặp:** "Nếu đã có debug rồi thì effect còn ý nghĩa nữa không?"

**Câu trả lời: Có. `effect()` và debug là hai khái niệm hoàn toàn khác nhau.**

### `effect()` — Công cụ runtime (thực thi side effects)

`effect()` dùng để **thực thi code** mỗi khi signal thay đổi giá trị. Đây là reactive primitive phục vụ **business logic**:

> 📄 **Code ví dụ:** [`examples/09-effect-cong-cu-runtime-thuc-thi-side-effects.ts`](examples/09-effect-cong-cu-runtime-thuc-thi-side-effects.ts)

### Inspect (DevTools) — chỉ xem trạng thái

> 📄 **Code ví dụ:** [`examples/10-inspect-devtools-chi-xem-trang-thai.ts`](examples/10-inspect-devtools-chi-xem-trang-thai.ts)

### So sánh

| | `effect()` | DevTools inspect |
|---|---|---|
| **Mục đích** | Thực thi side effects khi signal thay đổi | Kiểm tra/inspect trạng thái signal |
| **Chạy khi nào** | Tự động mỗi khi dependency thay đổi | Chỉ khi bạn mở DevTools |
| **Có thay đổi state không?** | Có thể (ghi file, gọi API, update DOM) | Không — chỉ đọc |
| **Cần trong production?** | Có | Không (chỉ dev mode) |
| **Ví dụ** | `effect(() => saveToDB(count()))` | DevTools Components tab |

> **Cách đọc bảng này:** từng dòng đối chiếu một khía cạnh giữa hai công cụ; hàng "Có thay đổi state không?" là ranh giới quan trọng nhất — effect ghi được, DevTools chỉ đọc.

### Kết luận

**`effect()` vẫn hoàn toàn có ý nghĩa** vì:

1. Debug chỉ cho bạn **xem** signal — `effect()` **hành động** khi signal thay đổi
2. Debug là **dev tool** — `effect()` là **runtime logic**
3. Không có `effect()` thì bạn không có cách nào chạy side effects reactive
4. Hai công cụ **bổ trợ** cho nhau: dùng debug để hiểu signal, dùng effect để phản ứng với sự thay đổi của signal

> **Tóm gọn 1 câu:** DevTools là "camera giám sát" chỉ xem được, còn `effect()` là "công nhân trực ca" thực sự hành động khi signal đổi — thiếu một trong hai thì app của bạn vừa mù vừa ì.

---

## Best practices

Mục này tổng hợp quy tắc dùng signal diagnostics đúng cách trong công việc hằng ngày.

1. **Dùng Angular DevTools** để inspect signals (không có `.debug` API)
2. **Dùng `provideCheckNoChangesConfig()`** (#60906) khi cần cấu hình check
3. **Dùng computed()** thay vì manual dependency tracking
4. **Tránh circular dependencies**
5. **Use production mode** khi deploy

## Chạy thử

Mục này hướng dẫn kiểm chứng signal diagnostics. **Lưu ý:** folder này chỉ chứa `examples/` (snippet), **không có `package.json`** — muốn xem DevTools signals graph, hãy chép code vào một project Angular 20, chạy `ng serve` rồi mở tab Components trong Angular DevTools.

- Lệnh chạy: tạo project Angular 20, chép snippet từ `examples/` vào rồi `ng serve` để xem signals graph trong DevTools.

> 📄 **Code ví dụ:** [`examples/11-chay-thu.sh`](examples/11-chay-thu.sh)

> **Tóm gọn 1 câu:** Không có `.debug` để gọi — cách "debug signal" thật là chạy app trong DevTools và xem signals graph, còn folder này chỉ có `examples/` để chép.

## Reference URL chính thức

- [Debug the signal graph — Angular DevTools](https://angular.dev/tools/devtools/signals)
- [`provideCheckNoChangesConfig()` PR #60906](https://github.com/angular/angular/pull/60906)
- [`effect()` — Angular API](https://angular.dev/api/core/effect)
- [Angular v20.0.0 Release Notes — GitHub](https://github.com/angular/angular/releases/tag/20.0.0)
