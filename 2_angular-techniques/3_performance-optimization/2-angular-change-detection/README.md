# Change Detection & ChangeDetectionStrategy.OnPush — Deep dive

> Nguồn: https://angular.dev/best-practices/skipping-subtrees — https://angular.dev/guide/zoneless — https://angular.dev/api/core/ChangeDetectionStrategy

## Change detection là gì?

Mục này trả lời câu hỏi nền tảng: Angular làm sao biết khi nào phải vẽ lại màn hình? Đọc để hiểu "máy móc" đứng sau mọi tối ưu hiệu năng phía dưới.

Change detection (CD) là cơ chế Angular **kiểm tra sự thay đổi của state để cập nhật DOM** — đồng bộ giữa model và giao diện. Mỗi component có một "người soi" riêng; toàn bộ cây component được quét theo thứ tự từ trên xuống. Hãy hình dung an ninh mặc định là "camera quét cả tòa nhà mỗi khi có tiếng động" — an toàn nhưng tốn điện; các mục sau sẽ cho bạn biết cách lắp "cảm biến từng phòng" thay thế.

Ba nguồn kích hoạt change detection:

- DOM events (click, keyup, submit...) trên các node trong component
- XHR/fetch/HttpClient callback, Promise
- Timer: `setTimeout()`, `setInterval()`

> **Tóm gọn 1 câu:** Change detection là "người soi" của Angular — được đánh thức bởi ba tiếng động: sự kiện DOM, callback async (HTTP/Promise), và timer.

## Hai chiến lược

Mục này so sánh hai "chế độ làm việc" của change detection. Đọc bảng để biết chọn chiến lược nào cho loại component nào — và lưu ý tin lớn từ v22 ở blockquote dưới bảng.

| Chiến lược | Khi nào chạy check | Dùng khi |
|---|---|---|
| `Default` (và `Eager` — tên mới từ v22) | Mọi lần CD chạy trong cây | Component có state đổi từ nhiều nguồn |
| `OnPush` | Chỉ khi input/reference thay đổi, hoặc sự kiện phát sinh trong component | Mọi component thuần hiển thị (phần lớn app) |

> **Cách đọc bảng này:** mỗi dòng là một chiến lược; cột "Khi nào chạy check" cho biết "người soi" thức dậy lúc nào, cột "Dùng khi" gợi ý tình huống nên chọn — đọc ngang từng dòng để so sánh.

> **Mới từ Angular v22**: `OnPush` là **mặc định** cho mọi component — bạn không cần khai báo `changeDetection: ChangeDetectionStrategy.OnPush` nữa. Chỉ khi bạn **tự chọn** `ChangeDetectionStrategy.Eager` (tên mới của `Default`) component mới bị qu mỗi lần cả cây quét. Rule `prefer-on-push-component-change-detection` của angular-eslint cũng chỉ cảnh báo khi bạn chủ động opt-out khỏi OnPush.

> **Tóm gọn 1 câu:** Từ v22 "cảm biến từng phòng" (OnPush) là mặc định — muốn về thời camera quét cả tòa nhà (Eager/Default) phải chủ động chọn mới được.

## OnPush hoạt động thế nào?

Mục này liệt kê chính xác ba "công tắc" đánh thức một component OnPush. Đọc để biết khi nào component của bạn render và khi nào nó "im lặng" — đây là gốc của mọi cạm bẫy OnPush.

Với `OnPush`, component chỉ được qu change detection khi **một trong các điều kiện** xảy ra:

1. Một trong các `@Input` (signal input hoặc property thường) nhận **reference mới**.
2. Một event binding trong template (hoặc của con cháu nó) được phát sinh.
3. Bạn chủ động đánh dấu qua `markForCheck()` (hoặc dùng signal — signal tự làm điều này).

### Ví dụ trực quan

> 📄 **Code ví dụ:** [`examples/01-vi-du-truc-quan.ts`](examples/01-vi-du-truc-quan.ts)

> 📄 **Code ví dụ:** [`examples/02-vi-du-truc-quan.ts`](examples/02-vi-du-truc-quan.ts)

### Nhánh nào bị "đóng băng"?

`OnPush` chỉ tắt **subtree** của component đó. Con cháu của một component `Default` (Eager) vẫn bị qu theo nhịp của zone/scheduler. Kết hợp hai lớp:

```
App (Eager/Default)
└── Layout (OnPush)          ← chỉ render khi input đổi hoặc event
    ├── SearchBar (Eager)    ← vẫn bị qu khi gõ phím... tránh!
    └── ResultList (OnPush)  ← an toàn
```

> Từ Angular v22, không còn "mặc định Eager" nữa — app mới gần như toàn OnPush trừ khi bạn chủ động đổi. Đây là một trong những thay đổi lớn về change detection của v22.

> **Tóm gọn 1 câu:** OnPush chỉ "đóng băng" nhánh của chính nó — cây nào có một component Eager thì nhánh đó vẫn bị qu theo nhịp cũ.

## markForCheck vs detectChanges

Mục này phân biệt hai hàm hay bị nhầm lẫn. Đọc để biết: một cái "đặt cờ xin quét sau" (markForCheck), một cái "quét ngay tại chỗ" (detectChanges).

> 📄 **Code ví dụ:** [`examples/03-markforcheck-vs-detectchanges.ts`](examples/03-markforcheck-vs-detectchanges.ts)

- **`markForCheck()`**: đánh dấu component **và mọi ancestor** lên tới root là "cần kiểm tra" ở lần change detection kế tiếp. Không qu ngay — chỉ "đặt cờ".
- **`detectChanges()`**: quét **ngay** component hiện tại + con cháu (bất kể OnPush), không đi lên cha. Dùng khi bạn muốn update DOM ngay lập tức (ví dụ trước một chuyển động animation). Ví von: `markForCheck` là để giấy xin lên lịch họp, `detectChanges` là kéo cả phòng họp luôn tại chỗ.

Với **signal**, hai hàm này gần như không cần nữa: gán `signal.set(...)` bên trong template binding đã tự trigger — đây là lý do signals + zoneless thay thế phần lớn code `markForCheck` cũ.

> **Tóm gọn 1 câu:** `markForCheck` đặt cờ chờ đợt quét sau, `detectChanges` quét ngay lập tức — và khi dùng signals, gần như không cần đụng đến cả hai.

## OnPush + RxJS: async pipe

Mục này nói về combo kinh điển giữa OnPush và RxJS. Đọc để hiểu vì sao `async` pipe là "trợ lý đắc lực" tự lo việc đánh thức component.

`async` pipe tự động `markForCheck` khi Observable phát giá trị — combo kinh điển với OnPush:

> 📄 **Code ví dụ:** [`examples/04-onpush-rxjs-async-pipe.ts`](examples/04-onpush-rxjs-async-pipe.ts)

Với Angular 22, dùng `toSignal`/`resource` thay thế sẽ gọn hơn:

> 📄 **Code ví dụ:** [`examples/05-onpush-rxjs-async-pipe.ts`](examples/05-onpush-rxjs-async-pipe.ts)

## Các cạm bẫy khi bật OnPush

Mục này là "hố đen" thường gặp khi chuyển sang OnPush — component không render dù data đổi. Đọc để biết 4 cách mắc bẫy và cách thoát.

1. **Mutate input object/array**: dùng `{ ...obj }`, `[...arr]` — hoặc chuyển sang signal input.
2. **Dùng service mutate state nhưng component quên signal**: với zoneless, service phải expose signal, không thể chỉ "gán biến".
3. **Third-party callback ngoài zone**: vẫn cần `markForCheck`/`NgZone.run` — hoặc wrap bằng `runOutsideAngular` rồi `markForCheck`.
4. **Quên `[ngModel]`/form event** không kích hoạt change detection như bạn nghĩ — kiểm tra bằng Angular DevTools (Flame graph) trước khi kết luận.

> **Tóm gọn 1 câu:** Cạm bẫy OnPush gần như xoay quanh một điều: bạn đổi dữ liệu theo cách mà OnPush "không nghe thấy" — luôn tạo reference mới hoặc dùng signal.

## Kết hợp Zoneless (v21+)

Mục này nói về bước tiến tiếp theo: bỏ hẳn Zone.js. Đọc để hiểu thế giới không có "camera quét tự động" thì việc render dựa vào gì.

Từ v21 zoneless là **mặc định** cho app mới (`ng new` không còn cài Zone.js). Khi đó:

- Change detection chỉ chạy khi có signal thay đổi, event trong template, hoặc `markForCheck` được gọi rõ ràng.
- `setTimeout`/Promise trong code thường **không** kích hoạt render — đây là khác biệt lớn nhất so với các app có Zone.
- Công cụ profile: Angular DevTools → tab *Change Detection* để xem chính xác component nào bị qu bao nhiêu lần.

> **Tóm gọn 1 câu:** Zoneless là "đèn chỉ sáng ở phòng có người": không còn camera quét toàn tòa — render chỉ xảy ra khi signal đổi, event trong template, hoặc `markForCheck` được gọi tường minh.

> 📄 **Code ví dụ:** [`examples/06-ket-hop-zoneless-v21.ts`](examples/06-ket-hop-zoneless-v21.ts)

## Checklist

Mục này là danh sách "soi lại trước khi gật đầu" — đủ các dòng dưới là app của bạn đang hưởng trọn OnPush + zoneless.

- [ ] Mọi component dùng `input()`/signal — không mutate input.
- [ ] Callback ngoài Angular (thư viện legacy) có `markForCheck()`.
- [ ] Hiển thị dữ liệu qua signal/computed, không qua property thường.
- [ ] Đã bật zoneless (hoặc đã chọn OnPush cho từng component khi chạy với zone).
- [ ] Profile bằng Angular DevTools trước khi tối ưu sâu.

> **Tóm gọn 1 câu:** Input bất biến, state qua signal, callback ngoài zone có đánh thức, và luôn đo bằng DevTools — đó là bộ tiêu chuẩn change detection v22.

## Tham khảo

- [angular.dev — Skipping subtrees with OnPush](https://angular.dev/best-practices/skipping-subtrees)
- [Zoneless](https://angular.dev/guide/zoneless)
- [ChangeDetectionStrategy API](https://angular.dev/api/core/ChangeDetectionStrategy)
- [Angular DevTools](https://angular.dev/devtools)
