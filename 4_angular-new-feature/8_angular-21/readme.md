# Angular 21 New Features

Tổng hợp các feature mới trong Angular 21. Mỗi folder chứa một demo project minh họa cho feature cụ thể. Hãy hình dung v21 như một đợt "thay nội quy": một mớ thứ từng là experimental giờ trở thành mặc định của cả căn nhà Angular.

## Tổng quan theo nhóm

Mục này chia 9 feature mới của v21 thành 6 nhóm theo chủ đề. Đọc mục này để có bức tranh tổng thể trước khi đi vào demo từng feature ở các folder.

### I. Forms & Reactivity

Nhóm này nói về cách v21 khai sinh forms API mới và làm cho kiểu dữ liệu chặt hơn. Đọc để biết hướng đi mới của form trong Angular.

Angular 21 cải thiện lớn cho forms system và reactive programming:

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [Signal Forms](1_signal-forms/) | Forms API mới — developer có thể implement validation logic cho form controls |
| 2 | [SimpleChanges là Generic Type](4_simple-changes-generic/) | `SimpleChanges` có generic type — type-safe cho `@Input()` properties |

> **Cách đọc bảng này:** cột `#` là số thứ tự trong nhóm, Feature là link tới demo project, Mô tả tóm tắt feature đó làm gì.

> **Tóm gọn 1 câu:** Nhóm này ra mắt Signal Forms và cho `SimpleChanges` biết trước kiểu — form và input đỡ bị "lạc quẻ".

### II. Performance & Default Configurations

Nhóm này nói về những gì v21 đổi thành mặc định — tức là bạn được hưởng lợi mà không cần cấu hình gì cả. Đọc để hiểu tại sao project mới của v21 "tự động" nhanh hơn.

Cải thiện performance và thay đổi defaults để phù hợp hơn với hiện tại:

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [Zoneless là Default](2_zoneless-default/) | Zoneless change detection trở thành default cho ứng dụng mới |
| 2 | [HttpClient Provided by Default](5_httpclient-default/) | Không cần gọi `provideHttpClient()` trong appConfig nữa |
| 3 | [Vitest là Default Test Framework](10_vitest-default/) | Vitest thay thế Jasmine/Karma — blazing fast test execution |

> **Cách đọc bảng này:** mỗi dòng là một mặc định mới của v21; Feature trỏ tới demo project, Mô tả cho biết thay đổi mang lại gì.

> **Tóm gọn 1 câu:** Nhóm này đổi ba cái "bình nóng lạnh mặc định" của Angular: zoneless, HttpClient có sẵn, và Vitest thay máy chạy test cũ.

### III. Angular Aria & Accessibility

Nhóm này nói về thư viện UI mới của Angular dành riêng cho accessibility (a11y). Đọc để biết Angular muốn UI component nào cũng "dễ dùng với mọi người".

Focus mạnh vào accessibility:

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [Angular Aria](3_angular-aria/) | UI library mới tập trung vào accessibility — developer preview |

> **Tóm gọn 1 câu:** Angular Aria là bộ "đồ nội thất thông minh" — component UI có sẵn hành vi keyboard/screen-reader, bạn chỉ việc bày vào nhà.

### IV. Migration Schematics

Nhóm này nói về các lệnh migration tự động. Đọc để biết cách dọn code cũ (`[ngClass]`, `[ngStyle]`) sang cú pháp binding mới chỉ bằng một lệnh.

Tự động migrate từ deprecated patterns sang modern ones:

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [NgClass to Class Binding](6_ngclass-to-class/) | Migration schematic: `[ngClass]` → `[class]` |
| 2 | [NgStyle to Style Binding](7_ngstyle-to-style/) | Migration schematic: `[ngStyle]` → `[style]` |

> **Cách đọc bảng này:** hai dòng là hai lệnh migration song song — Feature là lệnh schematic, Mô tả cho biết nó chuyển cú pháp nào sang cú pháp nào.

> **Tóm gọn 1 câu:** Nhóm này như hai "cỗ máy dọn dẹp" chạy lệnh là xong: directive cũ tự đổi thành class/style binding mới.

### V. API Improvements

Nhóm này nói về các cải tiến nhỏ nhưng đụng vào việc hàng ngày của bạn. Đọc để biết những chỗ typing/debugging trở nên dễ thở hơn.

Cải thiện nhỏ nhưng ý nghĩa cho daily coding:

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | [KeyValue Pipe — Optional Keys](8_keyvalue-optional-keys/) | `KeyValuePipe` cải thiện typing cho object có optional keys (`Partial<T>`) |
| 2 | [HTTP Response Type Safety](9_http-response-type/) | `HttpResponse`/`HttpErrorResponse` thêm `responseType` (`basic`/`cors`/`opaque`...) để debug CORS |

> **Cách đọc bảng này:** mỗi dòng là một cải tiến typing/debug; Feature trỏ tới demo, Mô tả nêu API nào được bổ sung gì.

> **Tóm gọn 1 câu:** Nhóm này vá những chỗ typing hay "trượt": object key tùy chọn và debug CORS giờ có thông tin rõ ràng hơn.

### VI. Bổ Sung Đáng Chú Ý (v21)

Nhóm này gồm các mục không gọn thành feature riêng nhưng ảnh hưởng cách bạn làm việc với Angular 21. Đọc để không bị bất ngờ khi viết code mới.

| # | Feature | Mô tả |
|---|---------|-------|
| 1 | MCP Server stable | Angular MCP Server lên stable — AI agent tra cứu API, docs, best practices trực tiếp từ IDE |
| 2 | `FetchBackend` (chưa default) | `withFetch()` cho HttpClient đã có, nhưng **chưa phải default** — sang v22 mới thành default (xem `9_angular-22`) |

> **Cách đọc bảng này:** hai dòng là hai mốc của AI và HTTP backend; hàng nào ghi "chưa default" nghĩa là sang version sau mới áp dụng.

> **Tóm gọn 1 câu:** V21 mở đường cho AI trong IDE (MCP stable) và đặt nền cho fetch backend — phần "mặc định hóa" còn chờ v22.

---

## ĐÁNH GIÁ TỔNG QUAN

Mục này gom lại ba câu hỏi: v21 giỏi ở điểm nào, cần coi chừng gì, và nên làm gì tiếp. Đọc để quyết định có upgrade ngay hay chưa.

### Điểm mạnh:

1. **Signal Forms chính thức có mặt** – Sau nhiều version chờ đợi, forms API mới đã có thể dùng được
2. **Zoneless là default** – Angular tiếp tục push signal-based architecture, zone.js ngày càng mờ nhạt
3. **Vitest blazing fast** – Test execution nhanh hơn đáng kể so với Jasmine/Karma
4. **Migration schematics mạnh mẽ** – Tự động migrate deprecated patterns, giảm manual work
5. **Accessibility focus** – Angular Aria cho thấy Angular team nghiêm túc về a11y

> **Tóm gọn 1 câu:** Sáu điểm mạnh xoay quanh một ý: v21 biến những gì từng là experimental thành mặc định — form mới, zoneless, Vitest.

### Điểm cần lưu ý:

1. **Angular Aria chưa stable** – Đang ở developer preview, có thể thay đổi API
2. **Migration từ Jasmine/Karma** – Project lớn cần plan kỹ khi migrate test framework
3. **Signal Forms vẫn đang phát triển** – Có thể có breaking changes trong tương lai gần
4. **Zoneless mặc định** – Project hiện có cần check compatibility khi upgrade

> **Tóm gọn 1 câu:** Cần lưu ý đều là chuyện "vừa mới default": API còn non, migration cần kế hoạch — giống dọn về nhà mới, đồ đạc chưa xếp xong.

### Lời khuyên:

- Upgrade sớm để tận dụng Vitest và zoneless defaults
- Chạy migration schematics (`ngclass-to-class`, `ngstyle-to-style`, `vitest`) trên project hiện có
- Thử Signal Forms cho forms mới — nhưng giữ complex forms với Reactive Forms approach hiện tại
- Đợi Angular Aria stable trước khi dùng trong production
- Kiểm tra compatibility nếu dùng custom providers hoặc interceptors (vì HttpClient giờ provide mặc định)

> **Tóm gọn 1 câu:** Upgrade sớm hưởng Vitest + zoneless, chạy schematics dọn code cũ, còn Angular Aria thì chờ stable rồi hẵng dùng production.

## Yêu cầu

Mục này nói về điều kiện tối thiểu để chạy các demo project. Bạn cần chúng vì các feature dùng API mới của Angular và Node.

- Angular 21+
- Node.js 20+

> **Tóm gọn 1 câu:** Cần Angular 21 trở lên và Node.js 20 trở lên là chạy được.

## Chạy thử

Mục này là các lệnh để bật một demo project lên chạy thử. Chọn folder bất kỳ trong danh sách trên rồi serve như một app Angular bình thường.

```bash
cd 1_signal-forms  # Hoặc project khác
npm install
ng serve