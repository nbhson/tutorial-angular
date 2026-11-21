# NgRx v22 — SignalStore là lựa chọn mặc định

> Nguồn: https://ngrx.io/guide/signals/signal-store — https://ngrx.io/guide/signals/signal-store/entity-management — InfoQ "NgRx 22: Resource Extensions"

## NgRx hôm nay: hai thế hệ

Mục này nói về hai "thế hệ" store trong NgRx và vì sao v22 nghiêng về thế hệ mới. Đọc để chọn đúng hướng trước khi bắt đầu project.

NgRx từ lâu gắn với pattern Redux (`Store` + `Actions` + `Reducers` + `Effects` + `Selectors` — bây giờ gọi là **NgRx Store "cổ điển"**). Từ v19+, NgRx mở rộng với **SignalStore** (`@ngrx/signals`) — store hiện đại xây trên Angular signals, nhẹ hơn và loại bỏ phần lớn boilerplate. Ví von: Store cổ điển như xe số sàn — mạnh, kiểm soát chính xác, nhưng phải đạp côn (viết action/reducer/effect) cho từng bước; SignalStore như xe số tự động — nhẩy là đi, chỉ cần biết signals là đủ.

> Khuyến nghị cho Angular v22: **project mới dùng SignalStore**. Store cổ điển (Store/Action/Reducer/Effect) vẫn được hỗ trợ nhưng phù hợp khi cần Redux DevTools strict-time-travel hoặc đang có sẵn codebase lớn dùng nó.

| | NgRx Store (cổ điển) | **SignalStore (`@ngrx/signals`)** |
|---|---|---|
| Nền tảng | RxJS + pattern Redux | Angular Signals |
| Boilerplate | Nhiều (action/reducer/effect/selector) | Tối giản: `withState/withComputed/withMethods` |
| DevTools | Redux DevTools | ✅ (store-devtools với `actionCreators`) |
| Typing | Đòi hỏi setup kỹ | Type-safe mặc định, DeepSignal |
| Học | Phải nắm RxJS + Redux | Chỉ cần signals |

> **Cách đọc bảng này:** mỗi dòng là một tiêu chí so sánh; cột giữa là thế hệ cũ, cột phải là thế hệ mới. Đọc dòng "Boilerplate" và "Học" trước nếu bạn đang cân nhắc chọn cho người mới.

> **Tóm gọn 1 câu:** NgRx nay có hai thế hệ — Store cổ điển như xe số sàn, SignalStore như xe số tự động xây trên signals; project mới v22 nên đi xe số tự động.

## Cài đặt

Mục này nói về lệnh cài đặt `@ngrx/signals`. Cài xong là dùng được SignalStore ngay trong project.

> 📄 **Code ví dụ:** [`examples/01-cai-at.sh`](examples/01-cai-at.sh)

Phiên bản hiện tại: `@ngrx/signals` 22.0.x (cập nhật 10/2026), yêu cầu Angular 22, TypeScript 6.0, RxJS ^6.5 || ^7.5.

## SignalStore — mô hình cơ bản

Mục này nói về cách một SignalStore được "lắp ráp". Đọc để hiểu tư duy cốt lõi: store không phải lớp Khổng Lồ gì cả, mà là bộ ghép từng feature — như lắp đồ chơi Lego, mỗi khối `withXxx` thêm một khả năng.

SignalStore là một class được sinh ra từ danh sách **features** — mỗi feature thêm một phần khả năng vào store. Kết quả là một service injectable bình thường:

| Feature | Thêm vào store |
|---|---|
| `withState(initial)` | State gốc — mỗi property thành một signal (nested object → deep signal) |
| `withComputed(fn)` | Derived state (giống `computed`) |
| `withMethods(fn)` | Methods, kể cả update state |
| `withProps(fn)` | Inject service, hằng số, helper |
| `withHooks({ onInit, onDestroy })` | Lifecycle: load data lúc init |
| `withEntities(entity)` | Quản lý danh sách entity chuẩn hoá |

> **Cách đọc bảng này:** đây là "hộp đồ chơi" của SignalStore — cột Feature là khối lắp ghép bạn chọn, cột Thêm vào store cho biết khối đó mang lại khả năng gì. Muốn store có gì, lắp đúng khối đó.

> 📄 **Code ví dụ:** [`examples/02-signalstore-mo-hinh-co-ban.ts`](examples/02-signalstore-mo-hinh-co-ban.ts)

> 📄 **Code ví dụ:** [`examples/03-signalstore-mo-hinh-co-ban.ts`](examples/03-signalstore-mo-hinh-co-ban.ts)

> **Tóm gọn 1 câu:** SignalStore là bộ Lego: `withState/withComputed/withMethods/...` là các khối — cần gì lắp nấy, ghép lại thành một service injectable hoàn chỉnh.

## withEntities — quản lý danh sách chuẩn hoá

Mục này nói về cách lưu danh sách item "đúng chuẩn" thay vì một mảng phẳng. Đọc để biết vì sao tra cứu theo id nhanh gấp bội và update không làm re-render lung tung.

`@ngrx/signals/entities` cung cấp collection chuẩn hoá (`ids` + `entityMap`) — tra cứu theo id là O(1), update một entity không làm re-render các entity khác. Ví von: thay vì lục lại cuốn danh bạ từ đầu để tìm một người (mảng phẳng), giờ mỗi người có một ngăn kéo đánh số — cần ai mở đúng ngăn đó (entityMap).

> 📄 **Code ví dụ:** [`examples/04-withentities-quan-ly-danh-sach-chuan-hoa.ts`](examples/04-withentities-quan-ly-danh-sach-chuan-hoa.ts)

Các updater có sẵn: `addEntity` / `setEntity` / `setAllEntities` / `upsertEntity` / `updateEntity` / `removeEntity` / `removeAllEntities` — tương đương `@ngrx/entity` adapter của thế hệ cũ, nhưng không cần reducer.

### Nhiều collection trong một store

Một store có thể quản nhiều "ngăn kéo" cùng lúc — ví dụ vừa `Flight` vừa `User` — bằng cách khai báo `withEntities` nhiều lần với collection name khác nhau.

> 📄 **Code ví dụ:** [`examples/05-nhieu-collection-trong-mot-store.ts`](examples/05-nhieu-collection-trong-mot-store.ts)

> **Tóm gọn 1 câu:** `withEntities` biến mảng phẳng thành tủ có ngăn đánh số (`ids` + `entityMap`) — tra O(1), update đâu ra đó, không đụng chạm chỗ khác.

## So sánh SignalStore với Store cổ điển

Mục này nói về phần "đối đầu trực tiếp" giữa hai thế hệ store. Đọc file ví dụ để thấy cùng một bài toán, bên SignalStore gọn bao nhiêu so với bên Store cổ điển.

> 📄 **Code ví dụ:** [`examples/06-so-sanh-signalstore-voi-store-co-ien.ts`](examples/06-so-sanh-signalstore-voi-store-co-ien.ts)

> **Tóm gọn 1 câu:** So code trực tiếp là thuyết phục nhất — cùng một chức năng, SignalStore bỏ được gần như toàn bộ lớp action/reducer/effect/selector.

## SignalStore với RxJS: `rxMethod`

Mục này nói về "cây cầu" nối thế giới RxJS với SignalStore. Đọc để xử lý được các luồng dữ liệu bất đồng bộ (HTTP, debounce, stream) mà vẫn giữ state bằng signals.

> 📄 **Code ví dụ:** [`examples/07-signalstore-voi-rxjs-rxmethod.ts`](examples/07-signalstore-voi-rxjs-rxmethod.ts)

> **Tóm gọn 1 câu:** `rxMethod` là cây cầu RxJS → SignalStore: stream dữ liệu vào phương thức, kết quả chảy thẳng vào state dạng signal.

## Root / route / component — chọn phạm vi

Mục này nói về "store nên sống ở đâu" trong cây DI. Đọc để tránh hai cực đoan: một store khổng lồ cho cả app, hoặc một store nhỏ lẻ rải rác khắp nơi.

> 📄 **Code ví dụ:** [`examples/08-root-route-component-chon-pham-vi.ts`](examples/08-root-route-component-chon-pham-vi.ts)

> Quy tắc chọn phạm vi: **một store cho mỗi khái niệm nghiệp vụ**, không phải mỗi component hay toàn app. Store component-level rất hợp cho màn hình phức tạp: `withHooks` load data, tự huỷ khi navigate đi.

> **Tóm gọn 1 câu:** Chọn phạm vi store theo khái niệm nghiệp vụ — như xếp đồ theo ngăn: đồ dùng chung để phòng khách (root), đồ riêng từng phòng để trong phòng đó (route/component).

## NgRx v22 — gì mới

Mục này nói về các thay đổi đáng chú ý của NgRx v22. Đọc để biết có gì mới đáng tận dụng và có breaking change nào cần sửa code.

- **Resource extensions** (`@ngrx/signals/resource`, experimental): customise hành vi `resource`/`httpResource` — giữ `value()` khi reload thay vì reset về `undefined`.
- **Dynamic deep signals**: state slice dạng union (`{ user: User } | null`) — mỗi member của literal được expose như một `DeepSignal` riêng, narrowing bằng `in`.
- **`SignalStoreFeatureType`** — helper typing để viết custom feature có type inference đầy đủ.
- `@ngrx/eslint-plugin` hỗ trợ ESLint v10, bỏ ESLint v8/eslintrc.
- Breaking changes đáng chú ý: `tapResponse` chỉ còn cú pháp object (`tapResponse({ next, error, complete })`); entity `selectId` infer type từ config.

> 📄 **Code ví dụ:** [`examples/09-ngrx-v22-gi-moi.sh`](examples/09-ngrx-v22-gi-moi.sh)

> **Tóm gọn 1 câu:** v22 tinh chỉnh SignalStore theo hướng "thông minh và nghiêm ngặt hơn": resource giữ giá trị khi reload, deep signals thông minh hơn, đổi lại vài cú pháp cũ bị bỏ.

## Khi nào dùng gì

Mục này là "bản đồ chỉ đường": cầm một bài toán state cụ thể, nhìn vào bảng là biết đi lối nào.

| Kịch bản | Giải pháp |
|---|---|
| State local vài biến | `signal()` trong component |
| State chia sẻ giữa vài component | SignalStore (component-level hoặc route-level) |
| State global đơn giản | SignalStore `providedIn: 'root'` hoặc `signalState()` |
| Entity list lớn | SignalStore + `withEntities` |
| Complex side effects, Redux DevTools, time-travel | NgRx Store cổ điển |

> **Cách đọc bảng này:** cột Kịch bản mô tả đúng tình huống bạn đang gặp, cột Giải pháp là công cụ nên chọn — đọc từ trên xuống, kịch bản càng nhỏ thì giải pháp càng nhẹ.

> **Tóm gọn 1 câu:** State càng nhỏ dùng công cụ càng nhẹ — từ `signal()` đơn lẻ lên SignalStore, chỉ quay lại Store cổ điển khi thật sự cần side effects phức tạp và time-travel.

## Lỗi thường gặp

Mục này nói về 4 lỗi SignalStore hay gặp nhất. Đọc để tự chẩn đoán khi code "cứng đầu" không chạy như ý.

- **Mutate state trực tiếp** (`store.flights().push(...)`) — SignalStore state là immutable; mọi thay đổi qua `patchState`.
- **Quên `withMethods`** — không thể gán trực tiếp `store.filter = 'x'`, phải qua method.
- **Đặt store component-level nhưng inject ở root** — kiểm tra `providedIn` và nơi `providers` được khai báo.
- **RxJS trong `withComputed`** — `computed` là sync; dùng `rxMethod` hoặc `toSignal` thay thế.

> **Tóm gọn 1 câu:** Ba chữ vàng khi dùng SignalStore: không mutate trực tiếp, update luôn qua method/`patchState`, và RxJS chỉ vào được qua `rxMethod`.

## Tham khảo

- [NgRx SignalStore](https://ngrx.io/guide/signals/signal-store)
- [Entity management](https://ngrx.io/guide/signals/signal-store/entity-management)
- [NgRx 22 changelog](https://github.com/ngrx/platform/blob/main/CHANGELOG.md)
- [Signals-based performance](../3_performance-optimization/26-signals-performance/README.md)
