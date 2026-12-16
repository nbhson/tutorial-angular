# Hydration

## Tổng quan

> Note: folder `1_hydration` thiếu chữ `d` (đúng là `hydration`) — giữ nguyên tên để tránh break link.

Hydration là cơ chế cho phép Angular tái sử dụng DOM đã render trên server (Server-Side Rendering) thay vì render lại từ đầu trên client. Angular 17 đưa full non-destructive hydration lên stable, giúp cải thiện LCP khoảng 40-50% và hiệu suất SSR đáng kể. Ví von: server bày sẵn bàn ăn, client không nấu lại từ đầu mà chỉ "nhận bếp" — giữ nguyên món đã dọn, gắn thêm nút bấm cho khách tương tác.

Khi không có hydration, Angular sẽ xóa toàn bộ DOM đã render trên server và render lại từ đầu trên client — gây ra `flickering` và lãng phí tài nguyên. Hydration giúp Angular "gắn lại" (reattach) event listeners và trạng thái vào DOM đã có sẵn.

> **Tóm gọn 1 câu:** Hydration giúp client "nhận bếp" từ server thay vì nấu lại từ đầu — hết flickering, LCP nhanh hơn 40-50%.

## Tái sử dụng DOM hoạt động thế nào?

Mục này giải thích chi tiết cơ chế "tái sử dụng DOM" — trái tim của hydration.

### Ví dụ: Danh sách Ninja

Giả sử server render trang HTML này — một danh sách 3 phần tử đã có sẵn trong DOM:

> 📄 **Code ví dụ:** [`examples/06-ninja-list-server-render.html`](examples/06-ninja-list-server-render.html)

#### ❌ Không có Hydration — "Đập đi xây lại"

Sơ đồ từng bước: client xóa toàn bộ DOM server vừa gửi về, render lại từ đầu rồi gắn lại listeners — kết quả là flickering và lãng phí:

> 📄 **Sơ đồ:** [`examples/07-so-do-khong-co-hydration.txt`](examples/07-so-do-khong-co-hydration.txt)

**Chi tiết từng bước:**
1. Server đã render xong HTML → gửi về client
2. Client **xóa toàn bộ** `<div id="ninja-list">...</div>` vừa nhận được
3. Client **tạo lại từ đầu** 3 `<div class="ninja">...</div>` mới
4. Client **gắn lại** event listeners (click, hover...)

→ **Lãng phí**: server đã làm xong rồi, client cứ xóa đi làm lại.

#### ✅ Có Hydration — "Dùng nhà có sẵn"

Sơ đồ ngược lại: client giữ nguyên DOM cũ, so sánh và chỉ patch phần khác biệt trước khi gắn listeners — không flickering, tiết kiệm:

> 📄 **Sơ đồ:** [`examples/08-so-do-co-hydration.txt`](examples/08-so-do-co-hydration.txt)

**Chi tiết từng bước:**
1. Server đã render xong HTML → gửi về client
2. Client **giữ nguyên** `<div id="ninja-list">...</div>` cũ
3. Client **so sánh** DOM server vs DOM client (Angular diff)
4. Client chỉ **patch** những chỗ khác biệt (nếu có)
5. Client **gắn event listeners** vào DOM đã có

→ **Tiết kiệm**: DOM đã có sẵn, chỉ cần "kích hoạt" nó.

### Non-destructive Hydration — Angular 17

Angular 17 dùng **non-destructive hydration** — không xóa DOM server, mà so sánh và chỉ patch phần khác biệt:

| Bước | Hành động | Kết quả |
|------|-----------|---------|
| 1 | Client nhận HTML từ server | DOM đã có sẵn |
| 2 | Angular tạo virtual DOM trên client | So sánh với DOM server |
| 3 | Chỉ patch phần khác biệt | Giữ nguyên phần giống nhau |
| 4 | Gắn event listeners + state | DOM "sống" lên |

> **Khác với destructive hydration (trước v17):** destructive xóa toàn bộ DOM server rồi render lại — non-destructive chỉ patch phần khác biệt, giữ nguyên phần giống nhau.

> **Tóm gọn 1 câu:** Tái sử dụng DOM = giữ nguyên HTML server đã render, chỉ cần "kích hoạt" event listeners và state — không xóa đi làm lại.

## Cấu trúc files

Mục này nói về tổ chức thư mục của demo. Đọc để biết file nào giữ vai trò gì trước khi đi vào chi tiết.

Demo gồm các file: `app.component.ts`/`.html` (root), `app.config.ts` (client), `app.config.server.ts` (server), `app.routes.ts`, `main.ts`, `main.server.ts`, `server.ts` kèm `angular.json`/`package.json`:

> 📄 **Sơ đồ:** [`examples/09-cau-truc-files.txt`](examples/09-cau-truc-files.txt)

## Chi tiết từng file

### `src/app/app.config.ts` — Client Configuration

Đây là file cấu hình quan trọng nhất cho hydration trên client-side. Trong v17 chỉ dùng `provideClientHydration()` thuần.

> Note version: `withEventReplay()` là v18+, incremental hydration là v19 developer preview — không dùng trong ví dụ v17.

> 📄 **Code ví dụ:** [`examples/01-src-app-app-config-ts-client-configuration.ts`](examples/01-src-app-app-config-ts-client-configuration.ts)

**Giải thích:**
- `provideClientHydration()` — kích hoạt hydration cho Angular app
- Constraints: block nào không hydrate được thì thêm `ngSkipHydration`; dùng transfer cache (`withHttpTransferCacheOptions`) để tránh refetch sau hydrate

### `src/app/app.config.server.ts` — Server Configuration

Cấu hình cho server-side rendering, sử dụng `mergeApplicationConfig` để kết hợp client config với server config.

> 📄 **Code ví dụ:** [`examples/02-src-app-app-config-server-ts-server-configuration.ts`](examples/02-src-app-app-config-server-ts-server-configuration.ts)

### `src/main.server.ts` — Server Bootstrap

Entry point cho server-side rendering, sử dụng `bootstrapApplication` với server config.

> 📄 **Code ví dụ:** [`examples/03-src-main-server-ts-server-bootstrap.ts`](examples/03-src-main-server-ts-server-bootstrap.ts)

### `src/app/app.component.ts` — Root Component

Root component đơn giản sử dụng `RouterOutlet`.

> 📄 **Code ví dụ:** [`examples/04-src-app-app-component-ts-root-component.ts`](examples/04-src-app-app-component-ts-root-component.ts)

## So sánh: Có vs Không Hydration

Mục này nói về khác biệt thực tế khi bật/tắt hydration. Đọc bảng để thấy rõ lợi ích nằm ở dòng nào.

| Aspect | Không Hydration | Có Hydration |
|--------|----------------|--------------|
| DOM Handling | Xóa DOM server, render lại từ đầu | Tái sử dụng DOM server |
| Time to Interactive (TTI) | Chậm hơn | Nhanh hơn đáng kể |
| Flickering | Có thể xảy ra | Không xảy ra |
| Event Listeners | Render lại sau khi DOM mới | Reattach vào DOM có sẵn |
| Performance | Lãng phì tài nguyên | Tối ưu tài nguyên |

> **Cách đọc bảng này:** đọc từng dòng theo cặp — cột giữa là hành vi cũ (không hydration), cột phải là hành vi mới. Trọng tâm nhất là dòng DOM Handling: một bên "đập đi xây lại", một bên "dùng nhà có sẵn".

> **Tóm gọn 1 câu:** Có hydration là "dùng nhà có sẵn" — nhanh, không nhấp nháy, tiết kiệm tài nguyên so với "đập đi xây lại".

## Lợi ích

1. **Giảm Time to Interactive (TTI)** — Không cần render lại toàn bộ DOM trên client
2. **Giữ nguyên event listeners** — Các event listeners từ server-rendered content được giữ nguyên
3. **Tránh flickering** — Không có hiện tượng nhấp nháy khi client tiếp quản DOM
4. **Non-destructive** — Tái sử dụng DOM server thay vì xóa và render lại

> **Tóm gọn 1 câu:** Bốn lợi ích cùng một gốc: tái sử dụng DOM server nên tương tác sớm hơn, mượt hơn, đỡ tốn kém hơn.

## Cách sử dụng

Mục này nói về các bước chạy demo.

> 📄 **Code ví dụ:** [`examples/05-cach-su-dung.sh`](examples/05-cach-su-dung.sh)

## Yêu cầu

- Angular 17+
- Node.js 18+

## Tài liệu tham khảo

- [Angular Hydration Guide](https://angular.dev/guide/hydration)
- [Incremental Hydration Guide (v19+ preview)](https://angular.dev/guide/incremental-hydration)
- [ProvideClientHydration API](https://angular.dev/api/platform-browser/provideClientHydration)
- [withEventReplay API (v18+)](https://angular.dev/api/platform-browser/withEventReplay)