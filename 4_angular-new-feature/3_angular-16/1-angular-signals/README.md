# Angular Signals (Angular 16 - Developer Preview)

> Signals là primitive reactive đại diện cho giá trị và cho phép theo dõi thay đổi theo cách được kiểm soát. Signals giúp Angular tối ưu change detection - chỉ update components thực sự thay đổi. Hiểu nôm na: signal là một chiếc chuông thông minh — bạn rung chuông (đổi giá trị), chỉ đúng người đăng ký nghe (phần UI phụ thuộc) mới chạy ra xem, cả khách sàn không phải dậy.

## Vấn đề

Với Default Change Detection, Angular phải check **tất cả components** trên trang vì không biết chính xác cái gì đã thay đổi. Giống như quản lý chấm công: thay vì hỏi từng nhân viên "anh có làm việc gì mới không?", cứ hỏi đúng những ai vừa báo cáo. Signals giúp Angular biết **chính xác** phần nào cần update.

> **Tóm gọn 1 câu:** Signals cho Angular biết chính xác cái gì đổi — khỏi quét lại cả trang.

## Writable Signals

Signpost: mục này dạy cách tạo signal và đọc/ghi giá trị — nền tảng cho mọi thứ phía sau.

> 📄 **Code ví dụ:** [`examples/01-writable-signals.ts`](examples/01-writable-signals.ts)

**Cách đọc giá trị:** Gọi signal như function → `counter()`. Khác React (`useState` trả về cặp giá trị), Angular cho gọi signal như hàm — gọn hơn.

**Cách thay đổi:**
> 📄 **Code ví dụ:** [`examples/02-writable-signals.ts`](examples/02-writable-signals.ts)

> **Tóm gọn 1 câu:** Signal đọc bằng cách gọi như hàm `counter()`, ghi bằng `.set()`/`.update()`.

## Computed Signals

Signpost: computed là signal sinh ra từ signal khác — tự cập nhật theo nguồn.

Signal được tạo từ signal khác. Tự động cập nhật khi signal nguồn thay đổi:

> 📄 **Code ví dụ:** [`examples/03-computed-signals.ts`](examples/03-computed-signals.ts)

**Cơ chế hoạt động:**
1. Khi tạo computed, function được gọi 1 lần để lấy initial value
2. Angular theo dõi các signal nào được đọc (gọi dạng `counter()`) bên trong computed để xác định dependency
3. Khi signal nguồn thay đổi → computed signal tự động cập nhật (lazy - chỉ tính lại khi có nơi đọc)

**Lưu ý quan trọng - dependencies là động:**
> 📄 **Code ví dụ:** [`examples/04-computed-signals.ts`](examples/04-computed-signals.ts)

**Dependencies là động** - được xác định lại mỗi khi computed function chạy lại. Chỉ signal nào thực sự được đọc ở lần chạy đó mới là dependency. Giống danh bạ được ghi lại mỗi lần gọi: lần này gọi ai thì lần đó danh bạ ghi tên đó.

> **Tóm gọn 1 câu:** computed tự tính lại theo signal nguồn — và danh sách nguồn được ghi lại động mỗi lần chạy.

## untracked() - Đọc không tạo dependency

Signpost: khi bạn muốn đọc signal mà không muốn bị "dính" theo dõi — dùng `untracked()`.

> 📄 **Code ví dụ:** [`examples/05-untracked-oc-khong-tao-dependency.ts`](examples/05-untracked-oc-khong-tao-dependency.ts)

> `untracked()` nhận vào một function, mọi signal đọc bên trong function đó đều không bị track làm dependency.

> **Tóm gọn 1 câu:** `untracked()` là "đọc lén" — lấy giá trị nhưng không đăng ký theo dõi.

## Effect API

Signpost: effect dùng để "làm việc ngoài lề" khi signal đổi — log, lưu localStorage, gọi API.

Effect dùng cho side effects (logging, localStorage, API calls...). Effect tự động theo dõi các signal được đọc bên trong và chạy lại khi chúng thay đổi:

> 📄 **Code ví dụ:** [`examples/06-effect-api.ts`](examples/06-effect-api.ts)

**Quy tắc theo official:**
- Effect theo dõi **động** các signal được đọc bên trong và chạy lại khi bất kỳ dependency nào thay đổi.
- Effect chạy **ít nhất 1 lần** khi khởi tạo.
- Thời điểm chạy do framework schedule (không đồng bộ ngay sau `set()`), nên chỉ dùng effect cho side-effect, không dùng để tạo derived value hay đồng bộ state.
- Effect phải được tạo trong **injection context** (vd: field initializer, constructor của component/directive/service). Nếu tạo ở nơi khác phải truyền `Injector` qua option `{ injector: ... }`.
- Mặc định effect tự hủy khi context (component/directive) bị destroy. Option `{ manualCleanup: true }` chỉ tồn tại trong giai đoạn v16 developer preview - từ v17 phải tạo effect trong injection context để tự cleanup, hoặc truyền `injector` tường minh nếu tạo ở nơi khác.

> **Tóm gọn 1 câu:** Effect là "máy thu sóng": nghe signal đổi rồi làm việc ngoài lề — chỉ dùng cho side effect, tạo trong injection context để tự dọn dẹp.

### Cơ chế Dependency Tracking trong Effect

**Điểm mấu chốt:** Chỉ có Signal **READ** (gọi signal function như `this.query()`) mới được theo dõi làm dependency. Signal **WRITE** (`.set()`, `.update()`) KHÔNG được track.

> 📄 **Code ví dụ:** [`examples/07-co-che-dependency-tracking-trong-effect.ts`](examples/07-co-che-dependency-tracking-trong-effect.ts)

**Bảng tóm tắt:**

| Thao tác | Code | Được track? | Gây effect chạy lại? |
|----------|------|-------------|---------------------|
| **Đọc signal** | `this.query()` | ✅ Có | ✅ Có (khi giá trị thay đổi) |
| **Ghi signal** | `this.results.set(...)` | ❌ Không | ❌ Không |
| **Đọc computed** | `this.fullName()` | ✅ Có | ✅ Có (khi giá trị thay đổi) |

> **Cách đọc bảng này:** cột "Được track?" trả lời câu hỏi Angular có ghi nhớ phụ thuộc không; cột cuối trả lời thao tác đó có khiến effect chạy lại không. Nhớ quy tắc: gọi hàm `()` là đọc, `.set()`/`.update()` là ghi.

**Vì sao không gây vòng lặp vô tận?**

> 📄 **Code ví dụ:** [`examples/08-co-che-dependency-tracking-trong-effect.ts`](examples/08-co-che-dependency-tracking-trong-effect.ts)

**Trường hợp đọc và ghi CÙNG signal:**
> 📄 **Code ví dụ:** [`examples/09-co-che-dependency-tracking-trong-effect.ts`](examples/09-co-che-dependency-tracking-trong-effect.ts)

**Rule đơn giản:**
```
Gọi hàm signal ()  = READ  = Track (tạo dependency)
Gọi .set()/.update() = GHI   = Không track (không tạo dependency)
```

> **Tóm gọn 1 câu:** Trong effect, chỉ các dòng *đọc* signal mới được ghi vào sổ theo dõi — dòng *ghi* thì không.

**Cleanup:**
> 📄 **Code ví dụ:** [`examples/10-co-che-dependency-tracking-trong-effect.ts`](examples/10-co-che-dependency-tracking-trong-effect.ts)

> Lưu ý: `{ manualCleanup: true }` chỉ tồn tại ở v16 developer preview. Cách đúng từ v16 stable trở đi là tạo effect trong injection context để framework tự cleanup, hoặc truyền `injector` tường minh nếu cần.

## Equality Check

Signpost: mục này giải thích vì sao đôi khi `set()` rồi mà UI không đổi — vì giá trị mới "bằng" giá trị cũ.

Signal mặc định dùng `===` (object identity) để so sánh (`equal` mặc định là `defaultEquals`). Quy trình 2-phase:

1. Khi `set()`/`update()` với giá trị mới, signal so sánh với giá trị cũ bằng hàm `equal`.
2. Nếu `equal(a, b) === true` → không emit, computed/effect/template phụ thuộc sẽ không chạy lại.

> 📄 **Code ví dụ:** [`examples/11-equality-check.ts`](examples/11-equality-check.ts)

> **Tóm gọn 1 câu:** Signal chỉ "rung chuông" khi giá trị mới khác cũ theo `===` — đổi thuộc tính bên trong object thì cần tạo object mới.

## Mutating Objects/Arrays

Signpost: mục này nói về cái bẫy lớn nhất — sửa trực tiếp object/array bên trong signal.

> 📄 **Code ví dụ:** [`examples/12-mutating-objects-arrays.ts`](examples/12-mutating-objects-arrays.ts)

## `mutate()` - Có ở v16, bị xóa ở v17 ❌

> `mutate()` **vẫn tồn tại trong Angular 16** (developer preview). Nó chỉ bị **xóa từ Angular 17** (PR #51821). Từ v17 trở đi chỉ dùng `update()` với immutable pattern.

> 📄 **Code ví dụ:** [`examples/13-mutate-co-o-v16-bi-xoa-o-v17.ts`](examples/13-mutate-co-o-v16-bi-xoa-o-v17.ts)

**Tại sao mutate bị xóa?**
- `mutate()` mutate trực tiếp giá trị bên trong signal (giống `this.list().push()`)
- Nó phá vỡ nguyên lý immutability của signals
- Không thể detect được thay đổi một cách đáng tin cậy

**Cách thay thế - dùng `update()`:**
> 📄 **Code ví dụ:** [`examples/14-mutate-co-o-v16-bi-xoa-o-v17.ts`](examples/14-mutate-co-o-v16-bi-xoa-o-v17.ts)

**So sánh mutate vs update:**
```
mutate():                          update():
┌─────────────┐                    ┌─────────────┐
│signal [1,2,3]│──push──► [1,2,3,4]│signal [1,2,3]│
│cùng reference│  (same object!)   │              │
└─────────────┘                    └──────┬──────┘
  ❌ === true (same ref)                  │
  ❌ Không trigger update                 ▼
                                    ┌─────────────┐
                                    │[1,2,3]→[...p,4]│
                                    │object mới!    │
                                    │ !== true      │
                                    └──────┬──────┘
                                           │
                                           ▼
                                    ✅ Trigger update!
```

> **Tóm gọn 1 câu:** `mutate()` sửa đồ cũ nên signal không nhận ra — dùng `update()` với object mới để Angular "thấy" thay đổi.

## Read-Only Signals

Signpost: computed trả về signal chỉ đọc — tránh người khác ghi đè nhầm.

> 📄 **Code ví dụ:** [`examples/15-read-only-signals.ts`](examples/15-read-only-signals.ts)

> **Tóm gọn 1 câu:** Read-only signal chỉ cho đọc — computed sinh ra loại này tự động.

## Signals & OnPush

Signpost: mục này cho thấy signals làm OnPush "tự động hóa" — hết cảnh quên `markForCheck()`.

Signals tự động integrate với OnPush components - không cần `markForCheck()`:

> 📄 **Code ví dụ:** [`examples/16-signals-onpush.ts`](examples/16-signals-onpush.ts)

**So sánh với OnPush cũ:**
> 📄 **Code ví dụ:** [`examples/17-signals-onpush.ts`](examples/17-signals-onpush.ts)

> **Tóm gọn 1 câu:** Signal đọc trong template tự kích hoạt OnPush — không cần gọi `markForCheck()` thủ công.

## Sharing Signals Across Components

Signpost: mục này dạy cách nhiều component dùng chung 1 signal qua Service.

> 📄 **Code ví dụ:** [`examples/18-sharing-signals-across-components.ts`](examples/18-sharing-signals-across-components.ts)

> **HTML sẽ tự động cập nhật khi signal ở Service thay đổi.** Không cần `markForCheck()` hay bất kỳ thao tác thủ công nào.

### Cơ chế hoạt động

```
counter.service.ts          component.ts                template.html
┌──────────────┐          ┌──────────────┐            ┌──────────────┐
│counterSignal │◄─update──│increment()   │            │{{counter()}} │
│  = signal(0) │          │              │            │              │
│              │          │counter =     │◄──lookup───│ Angular      │
│readonly      │──────────│  inject(...).│            │ dependency   │
│  counter     │          │  counter     │            │ tracking     │
└──────────────┘          └──────────────┘            └──────────────┘
       │                        │                           │
       │    khi update signal   │                           │
       └────────────────────────┴───────────────────────────┘
                                    │
                                    ▼
                              Angular detects change
                              → re-render {{counter()}}
```

### Bước chi tiết

1. **Template render** `{{counter()}}` → Angular gọi `counter()` → **tự động tạo dependency** giữa template và signal
2. **Component gọi** `increment()` → `counterService.incrementCounter()` → `counterSignal.update(val => val + 1)`
3. **Signal thay đổi** → Angular biết template có dependency với signal này → **tự động re-render**

> **Điểm mấu chốt:** Không quan trọng signal được tạo ở Component hay Service. Angular theo dõi việc **đọc signal** (`counter()`) ở đâu, và khi signal thay đổi, tất cả nơi đọc đều được update.

### So sánh với cách cũ

> 📄 **Code ví dụ:** [`examples/19-so-sanh-voi-cach-cu.ts`](examples/19-so-sanh-voi-cach-cu.ts)

## Flow Diagram

```
Default Change Detection:
  Any change → Check ALL components → Render

With Signals:
  Signal change → Angular knows dependency tree → Only update affected components
```

## Signals vs RxJS

Signpost: bảng này trả lời câu hỏi nóng "Signals thay được RxJS không?" — đáp án: chỉ một phần.

| Feature | Signals | RxJS |
|---------|---------|------|
| Syntax | Simple getter functions | Complex operators |
| Learning curve | Low | High |
| Use case | UI state, simple reactivity | Complex async, event streams |
| Zone.js dependency | Future: no | Yes |

> **Cách đọc bảng này:** đọc ngang từng dòng để so 2 công cụ cùng tiêu chí. RxJS như máy công nghiệp mạnh mẽ nhưng khó lái; Signals như xe máy gọn — đủ dùng cho hầu hết việc UI.

> **Tóm gọn 1 câu:** Signals cho state UI đơn giản, RxJS giữ lại cho event stream/async phức tạp.

## So sánh: computed vs effect vs update/set

Signpost: bảng này là "bản đồ phân công" — ai làm việc gì trong thế giới signals.

| | `computed()` | `effect()` | `update()`/`set()` |
|---|---|---|---|
| **Mục đích** | Tạo derived value (giá trị mới từ signal cũ) | Thực hiện side effect (log, API, DOM...) | **Thay đổi** signal |
| **Trả về** | Signal mới (read-only) | void | void |
| **Đọc signal** | ✅ Tạo dependency | ✅ Tạo dependency | ❌ Không đọc |
| **Ghi signal** | ❌ Không được phép | ❌ Không được phép | ✅ Chính nó |
| **Side effect** | ❌ Không được phép | ✅ Chính purpose | ❌ Không nên |
| **Khi nào chạy** | Lazy - chỉ khi có subscriber đọc | Mỗi lần signal dependency thay đổi | Chỉ khi gọi |
| **Auto cleanup** | ❌ Không cần | ✅ Tự cleanup khi component destroy | ❌ Không cần |

> **Cách đọc bảng này:** mỗi cột là 1 API; đọc xuống từng hàng để so mục đích/ràng buộc. Hàng "Đọc/Ghi signal" là quan trọng nhất — quyết định bạn được làm gì.

### Ví dụ minh họa

> 📄 **Code ví dụ:** [`examples/20-vi-du-minh-hoa.ts`](examples/20-vi-du-minh-hoa.ts)

### Flow khi signal thay đổi

```
this.count.set(5)
     │
     ▼
computed(() => this.count() * 2)    ← Tự update double = 10
     │
     ▼
effect(() => { console.log(double()); })  ← Chạy side effect
```

**Quy tắc đơn giản:**
- **Đọc signal + tạo giá trị mới** → dùng `computed()`
- **Đọc signal + làm gì đó bên ngoài** (log, save, call API) → dùng `effect()`
- **Ghi signal** → dùng `set()` hoặc `update()`

> **Tóm gọn 1 câu:** computed để tính, effect để làm việc ngoài, set/update để ghi — không trộn vai.

## Best Practices

Signpost: 4 quy tắc dưới đây là "luật chơi" khi dùng signals.

1. **Luôn dùng `set()` hoặc `update()`** – Không mutate trực tiếp
2. **Computed dependencies phải stable** – Luôn gọi signal trong mọi nhánh
3. **Effect cho side effects** – Không dùng computed cho side effects
4. **Signals + OnPush** – Kết hợp để tối ưu performance

> **Tóm gọn 1 câu:** Ghi bằng set/update, computed thuần túy tính toán, effect làm việc ngoài — kết hợp OnPush.

## RxJS Interop - toSignal / takeUntilDestroyed (Developer Preview ở v16)

Signpost: có code RxJS cũ? Mục này dạy cầu nối giữa 2 thế giới.

> 📄 **Code ví dụ:** [`examples/21-rxjs-interop-tosignal-takeuntildestroyed-developer-preview-o-v16.ts`](examples/21-rxjs-interop-tosignal-takeuntildestroyed-developer-preview-o-v16.ts)

> `toSignal()` / `toObservable()` / `takeUntilDestroyed()` nằm trong `@angular/core/rxjs-interop`, ở v16 vẫn là developer preview. `takeUntilDestroyed()` phải gọi trong injection context (constructor/field initializer), hoặc truyền `DestroyRef` tường minh.

> **Tóm gọn 1 câu:** Cầu nối RxJS ↔ signals có sẵn trong `rxjs-interop` — nhớ gọi trong injection context.

## Reference

Signpost: nguồn chính thức để tra sâu về signals.

- https://blog.angular.dev/angular-v16-is-here-4d7a28ec680d
- https://angular.dev/guide/signals
- https://angular.dev/guide/rxjs-interop
- https://blog.angular-university.io/angular-signals/

> **Tóm gọn 1 câu:** angular.dev/guide/signals là tài liệu chính thức đáng đọc nhất.