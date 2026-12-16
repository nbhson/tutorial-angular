# 5. afterRenderEffect

## Mô tả

`afterRenderEffect()` là lifecycle hook mới trong Angular 19 (experimental trong v19, **stable từ v20 / hiện tại đã stable**) kết hợp giữa `afterRender()` và `effect()`. Nó chỉ chạy lại callback khi **các signal dependency thay đổi** SAU KHI component render xong — thay vì chạy mỗi lần render như `afterRender()`.

Ví von dễ hiểu: `afterRender()` như máy bảo trì chạy quanh nhà sau mỗi lần khách ghé — kể cả khi chẳng có gì hỏng. `afterRenderEffect()` thông minh hơn: chỉ thức dậy đúng khi có "hệ thống" (signal) mà nó theo dõi bị thay đổi.

> **Tóm gọn 1 câu:** `afterRenderEffect()` = `afterRender()` + `effect()` — chờ render xong rồi chỉ chạy lại khi signal dependency thực sự đổi.

> Cả `afterRender()` và `afterRenderEffect()` đều nhận callback `(onCleanup) => void` — dùng `onCleanup(fn)` để đăng ký hàm dọn dẹp trước lần chạy kế tiếp. Điểm khác: `afterRender()` trả về `void`, còn `afterRenderEffect()` trả về **`AfterRenderRef`** có method `.destroy()` để hủy effect.

## Vấn đề giải quyết

> 📄 **Code ví dụ:** [`examples/01-van-e-giai-quyet.ts`](examples/01-van-e-giai-quyet.ts)

> 📄 **Code ví dụ:** [`examples/02-van-e-giai-quyet.ts`](examples/02-van-e-giai-quyet.ts)

## Cú pháp

> 📄 **Code ví dụ:** [`examples/03-cu-phap.ts`](examples/03-cu-phap.ts)

| Phase | Mô tả |
|-------|-------|
| `earlyRead` | Đọc DOM sớm, trước khi Angular ghi |
| `write` | Ghi DOM (thay đổi layout) |
| `mixedReadWrite` | Vừa đọc vừa ghi (mặc định) |
| `read` | Chỉ đọc DOM sau khi ghi xong |

> **Cách đọc bảng này:** đọc theo thứ tự dòng — đây chính là thứ tự các phase chạy trong một lượt render; cột Mô tả cho biết phase đó được phép làm gì (đọc, ghi, hay cả hai).

> Chỉ chạy trên **browser** (không chạy trên server/SSR). Callback **luôn chạy ít nhất 1 lần** sau lần render kế tiếp, kể cả khi chưa có dependency nào — các lần sau mới gate theo signal change.

## Files trong project

### `src/app/app.component.ts`

> 📄 **Code ví dụ:** [`examples/04-src-app-app-component-ts.ts`](examples/04-src-app-app-component-ts.ts)

### `src/app/app.component.html`

> 📄 **Code ví dụ:** [`examples/05-src-app-app-component-html.html`](examples/05-src-app-app-component-html.html)

## Flow so sánh

- Hai kịch bản click: "Update signal" → cả `afterRenderEffect` và `afterRender` đều chạy; "Update normal view" → `afterRenderEffect` KHÔNG chạy (không có dependency change) còn `afterRender` vẫn chạy — phần chạy thừa này là lý do `afterRenderEffect()` tối ưu hơn.

> 📄 **Sơ đồ:** [`examples/06-flow-so-sanh-afterrendereffect-voi-afterrender.txt`](examples/06-flow-so-sanh-afterrendereffect-voi-afterrender.txt)

## So sánh chi tiết

| Feature | `afterRender()` | `afterRenderEffect()` |
|---------|----------------|----------------------|
| Khi chạy | Sau mỗi lần render | Sau render khi dependency thay đổi |
| Track signals | ❌ Không | ✅ Có |
| Return value | `void` | `AfterRenderRef` (có `.destroy()` để hủy effect) |
| Cleanup | `onCleanup(fn)` | `onCleanup(fn)` |
| Use case | DOM operations cố định | Side effects phụ thuộc signal |
| Performance | Chạy thừa nếu không thay đổi | Tối ưu — chỉ chạy khi cần |

> **Cách đọc bảng này:** mỗi dòng là một tiêu chí so sánh trực tiếp giữa hai hook; dòng "Khi chạy" và "Track signals" giải thích cốt lõi vì sao `afterRenderEffect()` tiết kiệm hơn, các dòng còn lại là chi tiết API.

## Khi nào dùng afterRenderEffect?

- **Third-party library integration** cần update khi data thay đổi (chart, map)
- **DOM manipulation** phụ thuộc reactive data
- **Analytics/tracking** chỉ khi user thực sự thay đổi state
- **Scroll position** restore sau khi data load xong

> **Tóm gọn 1 câu:** Khi việc đụng DOM của bạn phụ thuộc signal — dùng `afterRenderEffect()` để nó chỉ chạy khi cần, đừng để `afterRender()` "vẽ lại nhà mỗi lần khách ghé".

## Reference

- [Angular afterRenderEffect API](https://angular.dev/api/core/afterRenderEffect)
- [Angular 19 Release Notes](https://blog.angular.dev/meet-angular-v19-7b29dfd05b84)
- [afterRender vs afterRenderEffect](https://angular.love/angular-19-whats-new)