# Angular 21 New Features

Tổng hợp các feature mới trong Angular 21 — bản chính thức phát hành **19/11/2025** (Angular v21.0.0). Mỗi folder chứa một README tài liệu kèm các ví dụ code trong `examples/` minh họa cho một feature cụ thể (lưu ý: các folder này **không phải project runnable** — không có `package.json`; muốn chạy thử thì tạo app v21 mới bằng `ng new` rồi áp theo code trong `examples/`). Hãy hình dung v21 như một đợt "thay nội quy": một mớ thứ từng là experimental giờ trở thành mặc định của cả căn nhà Angular.

## Tổng quan theo nhóm

Mục này chia 10 feature mới của v21 thành 6 nhóm theo chủ đề. Đọc mục này để có bức tranh tổng thể trước khi đi vào tài liệu từng feature ở các folder.

### I. Forms & Reactivity

Nhóm này nói về cách v21 khai sinh forms API mới và làm cho kiểu dữ liệu chặt hơn. Đọc để biết hướng đi mới của form trong Angular.

Angular 21 cải thiện lớn cho forms system và reactive programming:

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [Signal Forms](1_forms-reactivity/1_signal-forms/) | Forms API mới dựa trên Signals — **experimental** trong v21 (`@angular/forms/signals`), validation khai báo ngay cạnh model |
| 2 | [SimpleChanges là Generic Type](1_forms-reactivity/4_simple-changes-generic/) | `SimpleChanges` có generic type — type-safe cho `@Input()` properties |

> **Cách đọc bảng này:** cột `#` là số thứ tự trong nhóm, Feature là link tới thư mục tài liệu, Mô tả tóm tắt feature đó làm gì.

> **Tóm gọn 1 câu:** Nhóm này ra mắt Signal Forms (experimental) và cho `SimpleChanges` biết trước kiểu — form và input đỡ bị "lạc quẻ".

### II. Performance & Default Configurations

Nhóm này nói về những gì v21 đổi thành mặc định — tức là bạn được hưởng lợi mà không cần cấu hình gì cả. Đọc để hiểu tại sao project mới của v21 "tự động" nhanh hơn.

Cải thiện performance và thay đổi defaults để phù hợp hơn với hiện tại:

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [Zoneless là Default](2_performance-defaults/2_zoneless-default/) | Zoneless change detection trở thành default cho ứng dụng mới |
| 2 | [HttpClient Provided by Default](2_performance-defaults/5_httpclient-default/) | Không cần gọi `provideHttpClient()` trong appConfig nữa |
| 3 | [Vitest là Default Test Framework](2_performance-defaults/10_vitest-default/) | Vitest là runner mặc định cho app mới — stable, Jasmine/Karma vẫn được hỗ trợ đầy đủ |

> **Cách đọc bảng này:** mỗi dòng là một mặc định mới của v21; Feature trỏ tới thư mục tài liệu, Mô tả cho biết thay đổi mang lại gì.

> **Tóm gọn 1 câu:** Nhóm này đổi ba cái "bình nóng lạnh mặc định" của Angular: zoneless, HttpClient có sẵn, và Vitest thay máy chạy test cũ.

### III. Angular Aria & Accessibility

Nhóm này nói về thư viện UI mới của Angular dành riêng cho accessibility (a11y). Đọc để biết Angular muốn UI component nào cũng "dễ dùng với mọi người".

Focus mạnh vào accessibility:

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [Angular Aria](3_aria-accessibility/3_angular-aria/) | Thư viện headless directives về accessibility — **developer preview** ở v21 (8 pattern: Accordion, Combobox, Grid, Listbox, Menu, Tabs, Toolbar, Tree), stable ở v22 |

> **Tóm gọn 1 câu:** Angular Aria là bộ "đồ nội thất thông minh" — component UI có sẵn hành vi keyboard/screen-reader, bạn chỉ việc bày vào nhà.

### IV. Migration Schematics

Nhóm này nói về các lệnh migration tự động. Đọc để biết cách dọn code cũ (`[ngClass]`, `[ngStyle]`) sang cú pháp binding mới chỉ bằng một lệnh.

Tự động migrate từ pattern cũ sang pattern được khuyến nghị (lưu ý: `NgClass`/`NgStyle` **chưa bị deprecate** — chúng vẫn stable, chỉ là Angular nay "chỉ đường" sang class/style binding):

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [NgClass to Class Binding](4_migration-schematics/6_ngclass-to-class/) | Migration schematic: `[ngClass]` → `[class]` |
| 2 | [NgStyle to Style Binding](4_migration-schematics/7_ngstyle-to-style/) | Migration schematic: `[ngStyle]` → `[style]` |

> **Cách đọc bảng này:** hai dòng là hai lệnh migration song song — Feature là lệnh schematic, Mô tả cho biết nó chuyển cú pháp nào sang cú pháp nào.

> **Tóm gọn 1 câu:** Nhóm này như hai "cỗ máy dọn dẹp" chạy lệnh là xong: directive cũ tự đổi thành class/style binding mới.

### V. API Improvements

Nhóm này nói về các cải tiến nhỏ nhưng đụng vào việc hàng ngày của bạn. Đọc để biết những chỗ typing/debugging trở nên dễ thở hơn.

Cải thiện nhỏ nhưng ý nghĩa cho daily coding:

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [KeyValue Pipe — Optional Keys](5_api-improvements/8_keyvalue-optional-keys/) | `KeyValuePipe` thêm overload typing cho object có optional keys (`Partial<T>`) — chỉ đổi type, không đổi runtime |
| 2 | [HTTP Response Type Safety](5_api-improvements/9_http-response-type/) | `HttpResponse`/`HttpErrorResponse` thêm `responseType` (`basic`/`cors`/`opaque`...) để debug CORS — chỉ có giá trị khi dùng FetchBackend (`withFetch()`) |

> **Cách đọc bảng này:** mỗi dòng là một cải tiến typing/debug; Feature trỏ tới thư mục tài liệu, Mô tả nêu API nào được bổ sung gì.

> **Tóm gọn 1 câu:** Nhóm này vá những chỗ typing hay "trượt": object key tùy chọn và debug CORS giờ có thông tin rõ ràng hơn.

### VI. Bổ Sung Đáng Chú Ý (v21)

Nhóm này gồm các mục không gọn thành feature riêng nhưng ảnh hưởng cách bạn làm việc với Angular 21. Đọc để không bị bất ngờ khi viết code mới.

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | Angular MCP Server mở rộng | Server có sẵn từ v17; v21 bổ sung thêm tool — `find_examples` được promote lên stable, `onpush_zoneless_migration` (lập kế hoạch migrate OnPush + zoneless) thành tool stable — tổng cộng "bảy stable và experimental tools" (theo blog phát hành) |
| 2 | `FetchBackend` (chưa default) | `withFetch()` cho HttpClient đã có, nhưng **chưa phải default** — sang v22 mới thành default (xem `9_angular-22`) |

> **Cách đọc bảng này:** hai dòng là hai mốc của AI và HTTP backend; hàng nào ghi "chưa default" nghĩa là sang version sau mới áp dụng.

> **Tóm gọn 1 câu:** V21 mở rộng bộ tool AI trong IDE (MCP thêm tool stable) và đặt nền cho fetch backend — phần "mặc định hóa" còn chờ v22.

---

## ĐÁNH GIÁ TỔNG QUAN

Mục này gom lại ba câu hỏi: v21 giỏi ở điểm nào, cần coi chừng gì, và nên làm gì tiếp. Đọc để quyết định có upgrade ngay hay chưa.

### Điểm mạnh:

1. **Signal Forms ra mắt** – Forms API mới dựa trên signals chính thức xuất hiện, dù vẫn ở dạng experimental
2. **Zoneless là default** – Angular tiếp tục push signal-based architecture, zone.js ngày càng mờ nhạt
3. **Vitest blazing fast** – Test runner mặc định mới, chạy trên Node.js không cần browser
4. **Migration schematics mạnh mẽ** – Tự động dọn pattern cũ sang pattern khuyến nghị, giảm manual work
5. **Accessibility focus** – Angular Aria cho thấy Angular team nghiêm túc về a11y

> **Tóm gọn 1 câu:** Năm điểm mạnh xoay quanh một ý: v21 biến những gì từng là experimental thành mặc định — form mới, zoneless, Vitest.

### Điểm cần lưu ý:

1. **Angular Aria chưa stable** – Ở v21 đang là developer preview, API có thể đổi (mãi đến v22 mới stable)
2. **Migration từ Jasmine/Karma** – Project lớn cần plan kỹ khi migrate test framework (dù Karma/Jasmine vẫn được hỗ trợ đầy đủ, chưa buộc phải đổi)
3. **Signal Forms vẫn đang phát triển** – Experimental ở v21, có breaking changes trước khi stable (stable ở v22)
4. **Zoneless mặc định** – Project hiện có phụ thuộc zone.js sẽ được `ng update` tự thêm `provideZoneChangeDetection()`; cần kiểm chứng hành vi sau upgrade

> **Tóm gọn 1 câu:** Cần lưu ý đều là chuyện "vừa mới default": API còn non, migration cần kế hoạch — giống dọn về nhà mới, đồ đạc chưa xếp xong.

### Lời khuyên:

- Upgrade sớm để tận dụng Vitest và zoneless defaults
- Chạy migration schematics (`@angular/core:ngclass-to-class`, `@angular/core:ngstyle-to-style`, `@schematics/angular:refactor-jasmine-vitest`) trên project hiện có
- Thử Signal Forms cho forms mới — nhưng giữ complex forms với Reactive Forms approach hiện tại
- Ở v21: đợi Angular Aria stable trước khi dùng production (đã stable từ v22 — xem `9_angular-22`)
- Kiểm tra compatibility nếu dùng custom providers hoặc interceptors (vì HttpClient giờ provide mặc định, `provideHttpClient()` chỉ còn cần khi customise)

> **Tóm gọn 1 câu:** Upgrade sớm hưởng Vitest + zoneless, chạy schematics dọn code cũ, còn Signal Forms/Aria thì nắm rõ status experimental/preview trước khi đổ production.

## Yêu cầu

Mục này nói về điều kiện tối thiểu để dùng các feature/demo của v21. Bạn cần chúng vì các feature dùng API mới của Angular và ràng buộc toolchain.

Theo bảng tương thích chính thức ([angular.dev/reference/versions](https://angular.dev/reference/versions)), Angular **21.x.x** yêu cầu:

- **Node.js**: `^20.19.0 || ^22.12.0 || ^24.0.0` (trước đây tài liệu này ghi nhầm "Node.js 20+" — thực tế Node 20 phải từ **20.19** trở lên, hoặc bản LTS lớn hơn)
- **TypeScript**: `>=5.9.0 <6.0.0` (v21 bỏ hỗ trợ TypeScript < 5.9)
- **RxJS**: `^6.5.3 || ^7.4.0`

> **Tóm gọn 1 câu:** Angular 21 chạy trên Node ^20.19.0 || ^22.12.0 || ^24.0.0 với TypeScript từ 5.9 — "Node 20" thuần bản cũ là chưa đủ.

## Chạy thử

Mục này hướng dẫn thử nghiệm các feature. Vì các folder trong khu vực này chỉ chứa README + `examples/` (mã minh họa dạng snippet, không phải project runnable), cách chạy đúng là tạo app Angular 21 mới rồi áp code từ `examples/` vào:

- Tạo app bằng `ng new my-app-21`, `cd my-app-21` rồi `ng serve`; `ng test` chạy Vitest vì app mới đã cấu hình sẵn.

> 📄 **Code ví dụ:** [`examples/01-chay-thu-tao-app-moi-angular-21.sh`](examples/01-chay-thu-tao-app-moi-angular-21.sh)

Signal Forms nằm sẵn trong package `@angular/forms` của project vừa tạo — cứ `import { form, required } from '@angular/forms/signals'` rồi áp code từ `1_forms-reactivity/1_signal-forms/examples/` vào component của bạn.

> **Tóm gọn 1 câu:** Không có project để `ng serve` sẵn trong các folder này — hãy `ng new` app Angular 21 rồi dán code từ `examples/` vào để thử.

## Reference

- [Announcing Angular v21 — blog.angular.dev](https://blog.angular.dev/announcing-angular-v21-57946c34f14b)
- [Release notes 21.0.0 — GitHub](https://github.com/angular/angular/releases/tag/21.0.0)
- [Angular v21 Release page — angular.dev](https://angular.dev/events/v21)
- [Version compatibility — angular.dev](https://angular.dev/reference/versions)
- [What is new in Angular 21.0 — blog.ninja-squad.com](https://blog.ninja-squad.com/2025-11-20/what-is-new-angular-21.0/)
- [Angular 21 – what's new? — angular.love](https://angular.love/angular-21-whats-new)

> **Tóm gọn 1 câu:** Bốn nguồn chính để đối chiếu mọi claim trong khu vực này: blog phát hành, release notes GitHub, trang version của angular.dev và hai bài tổng hợp của community.