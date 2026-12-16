# 4. RxJS Interop — Custom Equality Function

## Mô tả

Angular 19 cập nhật `toSignal()` trong `@angular/core/rxjs-interop` với hỗ trợ **custom equality function**. Điều này cho phép kiểm soát chính xác khi nào signal được update từ Observable, tránh các render không cần thiết.

Ví von: bạn nhận hàng giao về nhà mỗi ngày, nhưng nếu lô hàng y hệt lô hôm trước thì khỏi cần mở kho — bạn từ chối nhập để khỏi phải xếp lại kệ. Custom equality chính là "quy tắc nhận hàng" đó: giống nhau thì skip, khác nhau mới update.

## Vấn đề giải quyết

Mục này cho thấy tại sao mặc định của `toSignal()` gây render thừa, và cách custom equality "gom gọn" lại.

> 📄 **Code ví dụ:** [`examples/01-van-e-giai-quyet.ts`](examples/01-van-e-giai-quyet.ts)

> 📄 **Code ví dụ:** [`examples/02-van-e-giai-quyet.ts`](examples/02-van-e-giai-quyet.ts)

> **Tóm gọn 1 câu:** Custom equality cho `toSignal()` giúp bạn tự định nghĩa "gọi là giống nhau" — giống thì không update, khỏi render thừa.

## Cú pháp

> 📄 **Code ví dụ:** [`examples/03-cu-phap.ts`](examples/03-cu-phap.ts)

## Files trong project

### `src/app/app.component.ts` — Demo chi tiết

> 📄 **Code ví dụ:** [`examples/04-src-app-app-component-ts-demo-chi-tiet.ts`](examples/04-src-app-app-component-ts-demo-chi-tiet.ts)

## Flow diagram

- Mỗi lần Observable phát giá trị, custom equality quyết định: `true` (giống lần trước) → không update signal, bỏ qua render; `false` → update signal rồi re-render.

> 📄 **Sơ đồ:** [`examples/06-flow-toSignal-custom-equality.txt`](examples/06-flow-toSignal-custom-equality.txt)

## So sánh before/after

| emission | Before (default) | After (custom equality) |
|----------|------------------|------------------------|
| `[1,2,3]` (giống initial) | Update → render | Skip → **no render** |
| `[1,2,3]` (giống prev) | Update → render | Skip → **no render** |
| `[1,2,4]` (khác) | Update → render | Update → render |

> **Cách đọc bảng này:** mỗi dòng là một lần Observable phát giá trị; so sánh cột giữa (mặc định — luôn render) và cột phải (custom equality — chỉ render khi thực sự khác). Hai dòng đầu là chỗ tiết kiệm được.

## Khi nào dùng custom equality?

- **Array signals** từ Observable (so sánh shallow)
- **Large objects** chỉ few fields thay đổi
- **Immutable data** patterns (Redux/NgRx stores)
- **Performance optimization** — giảm renders không cần thiết

> **Tóm gọn 1 câu:** Dùng custom equality khi Observable hay phát giá trị "giống hệt lần trước" — nó là cổng chặn render thừa hiệu quả nhất.

## API liên quan hay bị thiếu: `outputToObservable()` + `rxResource()`

> 📄 **Code ví dụ:** [`examples/05-api-lien-quan-hay-bi-thieu-outputtoobservable-rxresource.ts`](examples/05-api-lien-quan-hay-bi-thieu-outputtoobservable-rxresource.ts)

> `rxResource()` là cầu nối giữa `resource()` (Promise loader) và `httpResource()` (HttpClient chuyên dụng, hoàn thiện ở v20). Nếu demo chỉ nhắc `toSignal.equal` sẽ thiếu 2 API quan trọng của v19.

## Reference

- [Angular RxJS Interop Docs](https://angular.dev/guide/signals/rxjs-interop)
- [toSignal API](https://angular.dev/api/core/rxjs-interop/toSignal)
- [outputToObservable API](https://angular.dev/api/core/rxjs-interop/outputToObservable)
- [rxResource API](https://angular.dev/api/core/rxjs-interop/rxResource)
- [Angular 19 Release Notes](https://blog.angular.dev/meet-angular-v19-7b29dfd05b84)