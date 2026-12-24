# 2. Model Inputs (`model()`) — stable từ **v19.0**, v20 **không** đổi gì

> Folder nằm trong bộ "v20 API stability changes" nên tên dễ gây hiểu nhầm:
> **`model()` không hề stable trong v20.** Nó stable từ v19.0. v20 chỉ stabilize các API khác.

## TL;DR — 6 dòng hiểu bản chất

Mục này là toàn bộ câu trả lời nếu bạn chỉ có 30 giây.

1. `value = model(50)` khai báo **3 thứ cùng lúc**: input `value` + output ẩn `valueChange` + một `WritableSignal`.
2. Trong code thường nó **là** một signal: đọc `value()`, ghi `value.set(x)` / `value.update(...)`.
3. `input()` thì **không có** `set`/`update` — ghi vào input ở con là lỗi biên dịch, không phải "sync chậm".
4. Con đổi thì parent có đổi hay không **do parent quyết định**: `[(value)]` = có, `[value]` = không.
5. `model()` không chia sẻ một giá trị với parent — có **hai signal riêng** nối nhau bằng một event.
6. Output ẩn vẫn **bind** được (`(valueChange)="..."`), nhưng không **cầm** được: `child.valueChange` là `undefined`.

> **Tóm gọn 1 câu:** `model()` = `input()` + output `<tên>Change` auto-sinh + quyền ghi từ trong con; còn "cha có theo không" là do cú pháp bind của cha.

## Đính chính mốc "stable"

Mục này trả lời đúng câu hỏi "stable là stable từ bản nào, và stable nghĩa là gì".

"Stable" ở đây là **API stability tier** (`Experimental` → `Developer Preview` → `Stable`), nghĩa là Angular cam kết không breaking change cho tới major kế tiếp. Nó **không** liên quan tới "ứng dụng ổn định" (`ApplicationRef.isStable` / `PendingTasks`), và cũng **không** liên quan tới chữ Model trong MVVM.

| Bản | Ngày | Chuyện gì xảy ra với `model()` |
|---|---|---|
| v17.1 | 01/2024 | `input()` ra mắt — Developer Preview |
| **v17.2** | 02/2024 | **`model()` ra mắt — Developer Preview** (PR #54252) |
| v17.3 | 03/2024 | `output()` ra mắt — Developer Preview (PR #54650) |
| v19.0 | 11/2024 | **commit `1b1519224d`: "mark input, output and model APIs as stable"** |
| v20.0 | 05/2025 | **Không có dòng nào về `model()`** trong release notes |

Cột mốc rộng hơn của cả họ signal: `signal()` / `computed()` đã stable từ **v17.0** (commit `5b88d136af`), `effect` / `toSignal` / `linkedSignal` phải chờ tới **v20.0**.

Bằng chứng để tự kiểm tra: badge trên [`angular.dev/api/core/model`](https://angular.dev/api/core/model) ghi "stable since v19.0", và source `packages/core/src/authoring/model/model.ts` mang tag `@publicApi 19.0`.

V20 thật sự stabilize những gì (để khỏi nhầm với `model()`): `effect`, `linkedSignal` (#60741), `toSignal` (#60442), `toObservable` (#60449), `afterRender` → đổi tên `afterEveryRender` + stable, `PendingTasks`, incremental hydration; zoneless được đưa từ **Experimental** lên **Developer Preview** (vẫn chưa stable). Rất nhiều bài blog liệt kê chung chung "signal APIs stable trong v20" — đó chính là nguồn của cái tên folder này.

> **Tóm gọn 1 câu:** Nếu ai hỏi "`model()` stable trong v20 hả?" — đáp án đúng: **v19.0**; v20 là lượt của `effect`/`linkedSignal`/`toSignal`.

## Ba danh tính của một field `model()`

Mục này là "phần cứng" của API — hiểu bảng này là hiểu luôn phần còn lại.

```ts
value = model(50);
// tương đương khai báo cả ba:
//   1) @Input()  value        → parent đẩy giá trị vào
//   2) @Output() valueChange  → Angular TỰ SINH (tên input + "Change")
//   3) WritableSignal<number> → con tự đọc và tự ghi
```

| Bạn viết | Nó là gì | Ai được dùng |
|---|---|---|
| `{{ value() }}` | đọc signal | nội bộ con (template/class) |
| `value.set(60)` / `value.update(v => v + 1)` | ghi signal → **kèm emit `valueChange`** | con |
| `<app-slider [value]="x">` | input binding | parent |
| `<app-slider (valueChange)="...">` | output binding | parent |
| `<app-slider [(value)]="x">` | cả input + output | parent |

Kiểu trả về là `ModelSignal<T> extends WritableSignal<T>` — nên mọi thứ bạn đã biết về signal (`computed`, `effect`, `linkedSignal`) áp dụng nguyên xi.

> **Cách đọc bảng này:** hai hàng đầu là cách viết **bên trong child** (đọc/ghi signal), ba hàng sau là cách viết **ở parent** (input, output, hoặc cả hai).

## Câu hỏi cốt lõi: con đổi thì parent có đổi không?

Mục này là thứ hay bị hiểu sai nhất: câu trả lời **không nằm ở child**, mà ở cách parent bind. Cùng child `value = model(50)`, cùng dòng `this.value.set(60)`:

| Parent viết | Child sau `set(60)` | Parent sau `set(60)` | Vì sao |
|---|---|---|---|
| `[(value)]="volume"` | 60 | **60** ✅ | có listener `valueChange` được auto-sinh |
| `[value]="volume()"` | 60 | **50** ❌ | event bắn ra nhưng **không ai nghe** → mất đồng bộ |
| `(valueChange)="on($event)"` | 60 | tùy `on()` | parent nhận event, tự quyết định ghi gì |
| không bind | 60 | – | con dùng initial value `50` rồi sống độc lập |

**Quy tắc dấu ngoặc** (hay sai nhất — demo 14/15 viết đúng theo bảng này):

| Bind | Viết đúng | Vì sao |
|---|---|---|
| Hai chiều | `[(value)]="volume"` — **không** ngoặc | `ɵɵtwoWayProperty` tự unwrap signal khi đọc; listener sinh ra là `twoWayBindingSet(volume, $event) \|\| volume = $event` |
| Một chiều | `[value]="volume()"` — **có** ngoặc | input binding không unwrap gì cả; thiếu ngoặc là nhét nguyên object signal vào input |

Hai chiều mà viết `[(value)]="volume()"` thì đích ghi không còn là property/signal reference → không hợp lệ. Cũng vì đích ghi phải **writable**: dưới `strictTemplates`, bind `computed()` / `input()` / `asReadonly()` vào `[()]` bị template type-check chặn (Angular bọc đích ghi bằng `ɵunwrapWritableSignal`, chỉ nhận signal có `set` hoặc giá trị thường). Tắt strictTemplates thì không lỗi — `ɵɵtwoWayBindingSet` trả `false` và Angular gán đè `volume = $event`, biến field signal thành số thô, mấy dòng đọc `volume()` sau đó hỏng luôn.

Hai vai, đừng lẫn:

- **Child** quyết định *có được ghi hay không*: `input()` = không, `model()` = có.
- **Parent** quyết định *có nhận giá trị ngược hay không*: `[()]` = có, `[]` = không.

> 📄 **Demo 4 biến thể chạy thật:** [`examples/14-6-ba-cach-bind.ts`](examples/14-6-ba-cach-bind.ts) + [`examples/15-6-ba-cach-bind.html`](examples/15-6-ba-cach-bind.html)

> **Tóm gọn 1 câu:** `model()` *cho phép* hai chiều, `[()]` *mới làm* hai chiều chạy — thiếu một trong hai là parent đứng yên.

## Còn `input()` thì sao?

Mục này cắt nghĩa lầm tưởng phổ biến: "`input()` với `model()` khác nhau ở chỗ parent có sync được không". Không — **với `input()` bạn không thể ghi từ trong con ngay từ đầu.**

```ts
value = input(0);
this.value.set(60);
//     ~~~ TS2339: Property 'set' does not exist on type 'InputSignal<number>'
```

`InputSignal<T>` là signal **chỉ đọc** — đó là thiết kế cố ý để con không bao giờ làm lệch state của parent. Muốn con đổi, bạn có đúng hai đường: tự khai báo `output()` rồi emit tay, hoặc dùng `model()`.

> 📄 **Code ví dụ (3 phương án, kèm bảng chọn API):** [`examples/13-5-input-khong-the-set.ts`](examples/13-5-input-khong-the-set.ts)

> **Tóm gọn 1 câu:** `input()` không "sync kém hơn" — nó **cấm** con ghi; `model()` mới là API cho con ghi.

## Flow chi tiết

Mục này theo dõi một cú kéo slider từ đầu tới cuối — đọc để thấy "tự động" thực chất là sugar.

- Đường khử: `[(value)]="volume"` ≡ `[value]="volume()" (valueChange)="volume.set($event)"`
  (bản compile thật là `twoWayBindingSet(volume, $event) || (volume = $event)` — target là
  `WritableSignal` thì Angular ghi hộ bằng `.set($event)`, là property thường thì `= $event`).
- Vì sao lệch lâu như vậy mà con không "bật lại" giá trị cũ? Vì input binding chỉ được áp lại khi
  giá trị binding **thay đổi** — `oneWay()` vẫn 50 nên Angular không gọi `setInput` nữa.
- `set()` ở con → signal con đổi (render con) **và** emit `valueChange` → listener cha chạy → cha đổi.
- Sơ đồ ASCII đầy đủ cả nhánh "parent chỉ bind `[value]`":

> 📄 **Sơ đồ:** [`examples/11-flow-model-two-way-binding.txt`](examples/11-flow-model-two-way-binding.txt)

> **Tóm gọn 1 câu:** Một cú click chạy hết vòng tròn vì Angular đã *viết hộ bạn* cái listener ở parent — chứ không có phép màu đồng bộ nào bên dưới.

## "Ẩn" thì parent bắt `valueChange` bằng cách nào?

Câu hỏi rất tự nhiên: output không khai báo lấy một dòng thì lấy gì mà bind? Trả lời ngắn: **ẩn = bạn không phải viết, không phải không bind được.**

Output ẩn vẫn là output thật, public name luôn là `<tên input>Change` (theo alias nếu có), nên bind y hệt output thường:

```html
<app-model (valueChange)="onChange($event)" />                       <!-- chỉ chiều ngược -->
<app-model [value]="volume()" (valueChange)="onChange($event)" />    <!-- bản viết dài -->
<app-model [(value)]="volume" />                                     <!-- sugar của dòng trên -->
```

Cái bạn **mất** vì nó ẩn là *handle trong TypeScript*:

```ts
child = viewChild.required(ModelComponent);

this.child().valueChange?.subscribe(...)  // ❌ không tồn tại: TS báo
                                          //    "Property 'valueChange' does not exist on type 'ModelComponent'"
this.child().value.subscribe(...)         // ❌ model là Signal, không phải Observable
```

`valueChange` sống ở tầng metadata/template của directive, không phải property trên class. Suy ra có đúng ba cách "bắt":

| Cách | Viết | Chọn khi |
|---|---|---|
| 1. Event binding | `(valueChange)="on($event)"` hoặc `[(value)]="volume"` | parent là chỗ chứa state — case mặc định |
| 2. Đọc thẳng signal của con | `viewChild()` + `computed()`/`effect()` đọc `child().value()` | chỉ cần phản ứng, không cần biết "có event"; **không cần parent bind gì** |
| 3. `output()` tường minh song song | `valueLogged = output<number>()` rồi emit tay | cần `.subscribe()`, `pipe()`, gộp vào `combineLatest`, hoặc muốn **từ chối** giá trị con đưa lên |

Cách 2 đáng chú ý nhất: vì `model()` là signal thật nên *ai đọc nó cũng được thông báo* — đây là cách duy nhất bắt được chiều ngược mà parent không viết dòng bind nào:

```ts
live = viewChild.required(ModelComponent);
doubled = computed(() => this.live().value() * 2); // con set(60) → doubled chạy lại
```

> 📄 **Code ví dụ (3 cách, kèm bản sai và component tạo động):** [`examples/17-8-bat-value-change.ts`](examples/17-8-bat-value-change.ts)

> **Tóm gọn 1 câu:** Output ẩn **bind** được từ template, nhưng không **cầm** được bằng code TS — cần handle thì tự khai báo `output()`.

## Vậy có còn cần khai báo `output()` cho two-way không?

**Không.** Đây chính là cái `model()` mua cho bạn:

```ts
// CHILD — không @Output, không output(), không emit
value = model(0);
onInput(e: Event) { this.value.set((e.target as HTMLInputElement).valueAsNumber); }
```
```html
<!-- PARENT -->
<app-model [(value)]="volume" />   <!-- volume = signal(50) hoặc number thường đều được -->
```

Hai chiều chạy với **0 dòng nối dây**. Vẫn cần `output()` trong bốn tình huống:

| Tình huống | Vì sao `model()` không đủ |
|---|---|
| Event không mang state: `deleted`, `submitted`, `closed` | Không có giá trị nào để bind ngược |
| Muốn validate/guard trước khi nhận | `[(value)]` ghi thẳng vào parent; `(valueChange)="guard($event)"` thì parent quyết định |
| Cần handle RxJS (`.subscribe`, `pipe`, `toObservable`) | Output ẩn không cầm được (mục trên) |
| Một lần đổi phải bắn 2–3 event (`valueChange` + `valueTouched`) | `model()` chỉ sinh đúng một output `<tên>Change` |

Ghi nhớ: **state hai chiều → `model()`, sự kiện một chiều → `output()`.** Hai cái không loại trừ nhau, một component có thể có cả hai.

> **Tóm gọn 1 câu:** `model()` thay thế cặp `@Input + @Output` *khi bản thân nó là một giá trị state* — còn event thuần thì `output()` vẫn là API đúng.

## Ví dụ thực tế

Bốn ví dụ nền, mỗi cái một tình huống: API cơ bản, two-way binding, alias, component form. Demo 14/15 ở mục trên vẫn là phần quan trọng nhất.

### 1. API cơ bản (child + cách parent bind)

> 📄 **Code ví dụ:** [`examples/01-api-moi.ts`](examples/01-api-moi.ts)

### 2. Basic two-way binding (slider)

> 📄 **Code ví dụ:** [`examples/03-1-basic-two-way-binding.ts`](examples/03-1-basic-two-way-binding.ts) — parent bind ra sao xem luôn demo 14/15

### 3. Alias — tên bind khác tên field

> 📄 **Code ví dụ:** [`examples/05-3-custom-name.ts`](examples/05-3-custom-name.ts) · [`examples/06-3-custom-name.html`](examples/06-3-custom-name.html)

### 4. Form component (nhiều model cùng lúc)

> 📄 **Code ví dụ:** [`examples/07-4-form-component.ts`](examples/07-4-form-component.ts) · [`examples/08-4-form-component.html`](examples/08-4-form-component.html)

> **Tóm gọn 1 câu:** Bốn snippet này chỉ khác nhau ở *tình huống* — phần cứng vẫn là một: field `model()` + bind `[()]` ở parent.

## Bẫy hay gặp

Mục này là 6 lỗi kinh điển khi dùng `model()` — đa số không báo lỗi, chỉ chạy sai.

1. **Bind `[value]` rồi tưởng two-way.** Child đổi, parent đứng yên, lần parent push xuống sẽ ghi đè child.
2. **Nhầm dấu ngoặc khi bind signal.** Hai chiều: `[(value)]="volume"` (không ngoặc). Một chiều: `[value]="volume()"` (bắt buộc ngoặc — thiếu là đẩy nguyên object signal vào input, con nhận `Signal` thay vì `number`). Xem lại bảng "Quy tắc dấu ngoặc" ở mục Câu hỏi cốt lõi.
3. **Quên output mang theo alias.** `model(false, { alias: 'isEnabled' })` → output là `isEnabledChange`, không phải `checkedChange`.
4. **Kỳ vọng `transform`.** `ModelOptions` chỉ có `{ alias?, debugName? }` — **không có `transform`** như `input()`. Muốn ép kiểu (`booleanAttribute`, `numberAttribute`) thì tự chuẩn hoá trong con.
5. **Dùng `model()` cho thứ parent không bao giờ cần biết.** Đó chỉ là local state → dùng `signal()` thường, đừng rò rỉ API ra ngoài.
6. **Mutate object nhận từ `input()`/`model()`.** `this.user().name = 'Son'` không lỗi nhưng không bắn event → computed/effect của parent không chạy lại. Luôn tạo giá trị mới: `user.update(u => ({ ...u, name: 'Son' }))`.

> 📄 **Code ví dụ (bẫy 6, Bad vs Good):** [`examples/16-7-bay-mutation-object.ts`](examples/16-7-bay-mutation-object.ts)

> **Tóm gọn 1 câu:** Sáu cái bẫy chỉ là biến thể của hai lỗi: nhầm `[()]` thành `[]`, và sửa object tại chỗ thay vì tạo giá trị mới.

## So sánh trước / sau

Mục này đặt cạnh nhau hai cách viết cùng một slider — kiểu decorator phải tự nối dây, kiểu `model()` thì không.

### Trước (decorator, vẫn hợp lệ)

> 📄 **Code ví dụ:** [`examples/09-slider-kieu-decorator.ts`](examples/09-slider-kieu-decorator.ts)

### Sau (`model()`)

> 📄 **Code ví dụ:** [`examples/03-1-basic-two-way-binding.ts`](examples/03-1-basic-two-way-binding.ts) (cùng là slider, bỏ hết `@Output` + `emit`)
>
> Bonus: `model()` là signal thật nên đọc được trong `computed()`/`effect()` — điều `@Input` không làm được.

**Lợi ích đo được:**

- ✅ Bớt 1 property + 1 dòng `emit` mỗi input two-way
- ✅ Không còn khả năng "quên emit" — ghi signal là có event
- ✅ Reactive thật: dùng được trong `computed()`, `effect()`, `linkedSignal()`
- ✅ Type-safe: `model.required<T>()` thiếu bind là **lỗi biên dịch**
- ✅ Schematics hỗ trợ migrate từ v19: `ng generate @angular/core:signal-input-migration`, `@angular/core:output-migration`

> **Tóm gọn 1 câu:** Khác biệt thật sự chỉ là *Ai viết dòng emit?* — `@Output` bắt bạn viết, `model()` viết hộ bạn.

## Best practices

Mục này là 6 quy tắc thực chiến, xếp theo thứ tự ưu tiên khi design component.

1. Cần parent biết giá trị mới → **`model()`**, không phải `input()` + `output()`.
2. Tên field khớp tên binding (`[(volume)]` ↔ `volume = model(0)`); chỉ dùng `alias` khi giữ API cũ.
3. Giá trị bắt buộc phải có → `model.required<T>()` để lỗi sớm ở compile-time.
4. Dẫn xuất state từ model → `computed()`/`linkedSignal()`, đừng `effect()` + `set()` (vòng lặp ẩn).
5. Test: gán trực tiếp không được — dùng `fixture.componentRef.setInput('value', 60)` rồi đọc `component.value()`; muốn test chiều ngược thì bind trong host component với `[(value)]`.
6. Cần RxJS handle, hoặc muốn parent được *từ chối* giá trị con đưa lên → khai báo thêm `output()` tường minh song song; đừng cố `child.valueChange.subscribe`.

> **Tóm gọn 1 câu:** Dùng `model()` khi *giá trị* cần đi ngược lên parent (form control, toggle, phân trang) — không phải khi nào cũng two-way.

## Tự kiểm tra

Mục này 5 câu — trả lời được cả 5 nghĩa là bạn đã nắm `model()`.

1. `value = input(0)`, gọi `this.value.set(1)` → xảy ra gì?
2. `[(count)]="parentCount"` thực chất biên dịch thành gì?
3. Parent bind `[value]` một chiều, child `set(60)`: ai đúng, ai sai, hệ quả gì?
4. Muốn ép parent phải bind thì viết sao?
5. `parent.child().valueChange.subscribe(...)` (`child` là `viewChild`) → đúng hay sai? Nếu sai thì bắt bằng cách nào?

<details>
<summary>Đáp án</summary>

1. **Lỗi biên dịch** TS2339: `InputSignal` không có `set`/`update` (read-only là cố ý).
2. `[count]="parentCount()" (countChange)="parentCount.set($event)"` — bản compile thật là `twoWayProperty("count", ctx.parentCount)` + listener `twoWayBindingSet(parentCount, $event) || (parentCount = $event)`; target signal thì `.set()`, property thường thì `= $event`.
3. Child 60, parent vẫn 50 → **mất đồng bộ**; lần parent đổi sau đó sẽ ghi đè child. Muốn sync thì parent phải dùng `[()]` hoặc tự nghe `(valueChange)`.
4. `count = model.required<number>()` — thiếu bind là compile error; `model(0)` thì không bắt buộc.
5. **Sai** — `valueChange` là output ẩn, chỉ tồn tại ở tầng metadata/template, không phải property trên instance (`undefined`). Bắt bằng một trong ba cách: `(valueChange)` trong template, `viewChild` + đọc `child().value()` trong `computed()`/`effect()`, hoặc khai báo `output()` tường minh nếu cần handle RxJS.

</details>

## Chạy thử

Mục này hướng dẫn kiểm chứng bằng mắt. **Lưu ý:** folder chỉ chứa `examples/` (snippet), **không có `package.json`** — hãy chép demo 14/15 vào một project Angular 20.

- Lệnh chạy: `ng new demo-model`, chép `14-6-ba-cach-bind.ts` + `15-6-ba-cach-bind.html` vào `src/app`, `<app-demo />` trong `app.component.html`, rồi `ng serve`.

> 📄 **Code ví dụ:** [`examples/12-chay-thu.sh`](examples/12-chay-thu.sh)

> **Tóm gọn 1 câu:** Kéo 4 slider trong demo 14/15 là thấy ngay parent nào nhích, parent nào đứng — hết đoạn phải đoán.

## Reference URL chính thức

- [`model()` — Angular API](https://angular.dev/api/core/model) (badge "stable since v19.0") · [`ModelOptions`](https://angular.dev/api/core/ModelOptions) · [`ModelSignal`](https://angular.dev/api/core/ModelSignal)
- [Two-way binding guide](https://angular.dev/guide/templates/two-way-binding) · [Model inputs](https://angular.dev/guide/components/inputs#model-inputs)
- Cơ chế sugar: [`ɵɵtwoWayBindingSet`](https://github.com/angular/angular/blob/main/packages/core/src/render3/instructions/two_way.ts) (`isWritableSignal(target) ? target.set(value) : gán thường`) · [`twoWayBinding`](https://angular.dev/api/core/twoWayBinding) cho component tạo động
- [Angular v19.0.0 Release Notes — "mark input, output and model APIs as stable" (#57804)](https://github.com/angular/angular/releases/tag/19.0.0)
- [Angular v20.0.0 Release Notes — không có `model()`](https://github.com/angular/angular/releases/tag/20.0.0)
