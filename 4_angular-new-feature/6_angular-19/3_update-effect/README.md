# 3. Updates to the effect() function

## Mô tả

Angular 19 cập nhật quan trọng cho hàm `effect()` — loại bỏ `allowSignalWrites` flag và thay đổi thời gian thực thi effects để chạy đồng bộ với change detection cycle thay vì microtasks.

Hãy hình dung: trước đây effect giống người giao hàng chạy "đường tắt" qua ngõ microtask — đến lúc nào không ai kiểm soát. Từ v19, component effect được đưa chạy đúng "trục chính" cùng change detection — DOM đã update xong mới đến lượt nó, nên hành vi dễ đoán hơn hẳn.

## Vấn đề giải quyết

### 1. Loại bỏ `allowSignalWrites` flag

Mục này nói về việc xóa bỏ rào cản khi ghi signal trong effect — trước đây phải xin phép bằng flag, giờ ghi thoải mái.

Trước Angular 19, để ghi signal trong effect, bạn phải bật flag này:

> 📄 **Code ví dụ:** [`examples/01-1-loai-bo-allowsignalwrites-flag.ts`](examples/01-1-loai-bo-allowsignalwrites-flag.ts)

> 📄 **Code ví dụ:** [`examples/02-1-loai-bo-allowsignalwrites-flag.ts`](examples/02-1-loai-bo-allowsignalwrites-flag.ts)

> Đính chính: nói "mặc định `true`" là SAI — v19 **xóa** option `allowSignalWrites` khỏi signature `effect(fn, options)`. Truyền `{ allowSignalWrites: true }` sẽ báo lỗi type/compile.

### 2. Thay đổi thời gian thực thi

Mục này so sánh thời điểm effect chạy trước và sau v19 — lý do chính khiến behavior dễ dự đoán hơn.

- Timing chạy `effect()` trước và sau Angular 19 — microtask queue so với chạy đồng bộ trong change detection (root effects vẫn dùng microtask).

> 📄 **Sơ đồ:** [`examples/07-so-do-timing-effect-truoc-va-sau-v19.txt`](examples/07-so-do-timing-effect-truoc-va-sau-v19.txt)

> Phân biệt: **component effects** (tạo trong component/directive context) → chạy trong CD cycle; **root effects** (tạo ở application root, ngoài CD) → vẫn schedule qua microtask.

> **Tóm gọn 1 câu:** Hai thay đổi của v19: ghi signal trong effect khỏi cần flag (nay bị xóa hẳn), và component effect chạy đồng bộ với change detection thay vì "chui" qua microtask.

## Files trong project

### `src/app/app.component.ts` — Component minh họa

> 📄 **Code ví dụ:** [`examples/03-src-app-app-component-ts-component-minh-hoa.ts`](examples/03-src-app-app-component-ts-component-minh-hoa.ts)

### `src/app/app.component.html` — Template minh họa

> 📄 **Code ví dụ:** [`examples/04-src-app-app-component-html-template-minh-hoa.html`](examples/04-src-app-app-component-html-template-minh-hoa.html)

## Code Examples

### Ví dụ 1: Effect ghi signal trực tiếp

> 📄 **Code ví dụ:** [`examples/05-vi-du-1-effect-ghi-signal-truc-tiep.ts`](examples/05-vi-du-1-effect-ghi-signal-truc-tiep.ts)

### Ví dụ 2: Timing mới trong action

> 📄 **Code ví dụ:** [`examples/06-vi-du-2-timing-moi-trong-action.ts`](examples/06-vi-du-2-timing-moi-trong-action.ts)

## So sánh effect() trước và sau Angular 19

| Feature | Trước Angular 19 | Angular 19 |
|---------|------------------|------------|
| `allowSignalWrites` | Phải bật thủ công `{ allowSignalWrites: true }` | **Bị xóa** khỏi signature `effect(fn, options)` — ghi signal luôn được phép |
| Timing (component effects) | Microtask | Change Detection cycle |
| Timing (root effects) | Microtask | Vẫn microtask (ngoài CD context) |
| predictability | Có thể chạy sai lúc | Đồng bộ với component tree (component effects) |
| Khuyến nghị | Tránh ghi signal trong effect | An toàn để ghi signal |

> **Cách đọc bảng này:** mỗi dòng so sánh một mặt của `effect()` giữa hai thời kỳ (trước/sau v19); dòng `allowSignalWrites` và `Timing (component effects)` là hai thay đổi cốt lõi, dòng còn lại là hệ quả.

## Ghi signal bên trong effect() — 4 điều cần biết

### 1. `effect()` được phép ghi signal — nhưng có điều kiện

`effect()` là nơi bạn **đồng bộ state với thế giới bên ngoài** (DOM, localStorage, WebSocket, service...). Từ Angular 19, việc ghi signal bên trong effect **không cần opt-in nào cả** — flag `allowSignalWrites` đã bị xóa hẳn (xem mục "Loại bỏ `allowSignalWrites` flag" ở trên; truyền nó vào `effect()` giờ sẽ lỗi compile). Điều kiện duy nhất: signal ghi **không được nằm trong tập signal mà chính effect đó đọc** (xem mục 3). Lưu ý: với các phiên bản **trước v19**, các ví dụ dưới đây sẽ throw nếu thiếu `{ allowSignalWrites: true }`.

```ts
effect(() => {
  const query = routeSignal();      // đọc
  localStorage.setItem('q', query); // ghi ra ngoài — OK
});
```

### 2. Vì sao có người lại ghi signal *khác* bên trong effect?

Pattern phổ biến là **effect làm "sink"**: nhận thay đổi từ nguồn này rồi đẩy sang một signal khác để phần khác trong app đọc.

```ts
effect(() => {
  const user = currentUser();
  if (user) {
    permissionsSignal.set(computePermissions(user)); // signal KHÁC
  }
});
```

Signal `permissionsSignal` không bị effect này đọc, nên không có loop — các component đọc nó sẽ tự re-render.

### 3. Cạm bẫy: ghi signal *mà chính effect đang đọc* → infinite loop

```ts
effect(() => {
  const count = countSignal();   // đọc
  countSignal.set(count + 1);    // ❌ ghi chính nó → effect chạy lại → loop vô hạn
});
```

Angular **không có cơ chế phát hiện self-write** và không ném lỗi chuyên biệt cho trường hợp này: effect chỉ đơn giản được re-queue và chạy lại, tạo thành **vòng lặp vô hạn** — treo tab (component effect chạy đồng bộ trong change detection) hoặc lặp cho đến khi treo máy (root effect qua microtask). Đây là lý do phải tự kiểm tra dependency của mình.

### 4. Lời khuyên quan trọng từ Angular team

- **Đừng dùng effect để tính toán state** — đó là việc của `computed()`. Nếu bạn thấy mình viết `effect` chỉ để `.set()` một giá trị suy ra từ signal khác, 90% trường hợp nên thay bằng `computed()`.
- `effect()` chỉ nên dùng khi có **tác dụng phụ** (side effect): gọi API, ghi storage, thao tác DOM, điều hướng...
- Từ Angular 19, có `linkedSignal`, `resource()`, và `afterRenderEffect()` để thay thế nhiều pattern effect cũ.

> **Tóm gọn 1 câu:** Ghi signal trong effect không phải tính năng cần thiết kế, nó chỉ là *được phép* — và thường là dấu hiệu bạn nên cân nhắc `computed()` thay thế.

## Lưu ý quan trọng

⚠️ `effect()` vẫn đang ở giai đoạn **Developer Preview** trong Angular 19, trở thành **stable từ v20**. Tuy nhiên, những cập nhật này là bước tiến quan trọng hướng tới stable API.

> **Tóm gọn 1 câu:** Từ v19, ghi signal trong effect không cần xin phép và effect chạy đúng nhịp change detection — như đưa người giao hàng từ đường ngõ lên trục chính.

## Reference

- [Angular 19 — Updates to effect()](https://angular.love/angular-19-whats-new)
- [Angular 19 Release Blog](https://blog.angular.dev/meet-angular-v19-7b29dfd05b84)
- [effect() API Docs](https://angular.dev/api/core/effect)