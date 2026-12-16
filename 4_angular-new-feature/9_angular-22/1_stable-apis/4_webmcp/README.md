# WebMCP — MCP Chạy Trong Trình Duyệt

## WebMCP là gì?

Mục này giải thích WebMCP là gì và vì sao nó đáng chú ý dù vẫn experimental. Đọc để nắm được ý tưởng "đưa tay cho AI dùng ngay trong trình duyệt" trước khi xem API.

WebMCP (Web Model Context Protocol) là một **web standard mới nổi (emerging)** cho phép ứng dụng web expose các tools có cấu trúc trực tiếp cho AI agents chạy ngay trong trình duyệt — không cần glue phía server.

Thay vì để AI agent lái một UI phức tạp qua các tương tác DOM (điền form nhiều bước), ứng dụng đăng ký các tools có tên để agent gọi trực tiếp (ví dụ tool `registerUser` thay vì phải điền form từng bước).

> ⚠️ **Lưu ý**: Tính năng này ở tài liệu chính thức là **experimental** — API có thể thay đổi ngoài major versions. Không nên dùng cho production mà chưa nắm rõ ràng buộc.

## Vấn đề giải quyết — WebMCP dùng để làm gì trong Angular web?

Mục này giải thích phần "Web" trong WebMCP khác gì MCP server quen thuộc, kèm 4 ứng dụng thực tế trong app Angular. Đọc để biết WebMCP giải được bài toán nào mà backend làm không được.

### MCP bình thường vs WebMCP

Điểm mấu chốt nằm ở chữ **"Web"** trong **Web**MCP. Hãy hình dung MCP server như một trợ lý đứng ngoài cửa hàng — nó chỉ hỏi được nhân viên (backend). WebMCP thì cho trợ lý bước thẳng vào sàn bán hàng, tự xem quầy nào có gì và bấm máy POS luôn.

**MCP (bạn đã biết):** gắn với **server**. AI agent gọi các tool nằm trên một server — đọc file, truy vấn DB, gọi API... Những thứ này **chỉ có ở phía backend**.

**WebMCP:** gắn với **trình duyệt**. AI agent gọi trực tiếp các thứ **chỉ tồn tại ở phía frontend** — mà một MCP server phía server **không bao giờ chạm tới được**:

| Chỉ có ở phía frontend | MCP server (backend) có được không? |
|---|---|
| State của component/signal (ví dụ `count = signal(0)`) | ❌ Server không biết |
| Form đang mở, giá trị người dùng đang nhập | ❌ Server không biết |
| Hành động cập nhật UI trực tiếp | ❌ Server không làm được |
| Session/login đang diễn ra trong trình duyệt | ❌ Server không biết |

> **Cách đọc bảng này:** cột trái là dữ liệu/hành động chỉ tồn tại trong trình duyệt của người dùng, cột phải xác nhận server không chạm được tới — chính là "điểm sáng" WebMCP khai thác.

> **Tóm gọn 1 câu:** MCP server lo việc phía backend, WebMCP lo phần mà server "mù": state, form, session đang sống trong trình duyệt.

### Ý tưởng tổng quát

WebMCP biến Angular app thành nơi mà một AI trợ lý chạy ngay trong trang web có thể **vừa đọc state thật, vừa thao tác thật trên app** — như thể nó "chui vào" bên trong app vậy.

### Cụ thể, 4 ứng dụng thực tế

#### 1. AI trợ lý trong app biết trạng thái thật của app

App điều khiển nhiệt độ. Người dùng hỏi AI: *"Nhiệt độ đang bao nhiêu?"*

> 📄 **Code ví dụ:** [`examples/01-1-ai-tro-ly-trong-app-biet-trang.ts`](examples/01-1-ai-tro-ly-trong-app-biet-trang.ts)

→ Không có WebMCP, AI trợ lý chỉ là một "cái hộp chat" treo ở góc màn hình, **không biết gì về app**. Có WebMCP, nó đọc được tận bên trong.

#### 2. AI thao tác thật trên app (không cần người dùng click)

Người dùng nói: *"Đặt nhiệt độ lên 25 độ giúp tôi"*

> 📄 **Code ví dụ:** [`examples/02-2-ai-thao-tac-that-tren-app-khong.ts`](examples/02-2-ai-thao-tac-that-tren-app-khong.ts)

Vì `temperature` là signal, màn hình **tự động cập nhật lên 25°C** ngay lập tức. AI vừa trả lời vừa **làm thật việc** trong app.

#### 3. AI điền & gửi form cho người dùng (Signal Forms)

Đây là ứng dụng "đắt giá" nhất và chỉ có ở Angular. Form Angular khai báo `experimentalWebMcpTool` là tự biến thành một tool:

> 📄 **Code ví dụ:** [`examples/03-3-ai-ien-gui-form-cho-nguoi-dung.ts`](examples/03-3-ai-ien-gui-form-cho-nguoi-dung.ts)

Người dùng nói: *"Đăng ký giúp tôi, tên Alice"* → AI gọi `registerUser` → Angular **tự validate** → AI nhận lỗi "thiếu họ" → **tự sửa gọi lại** → hợp lệ → submit. Người dùng **không phải gõ form**.

→ Đây là điểm mà một MCP server bên backend **không thể làm**: validation, state và submission đều là thứ của frontend.

#### 4. Tool gắn với từng route (dashboard/admin)

Admin dashboard có tool riêng chỉ hoạt động khi đang ở route đó:

> 📄 **Code ví dụ:** [`examples/04-4-tool-gan-voi-tung-route-dashboard-admin.ts`](examples/04-4-tool-gan-voi-tung-route-dashboard-admin.ts)

→ Kết hợp `withExperimentalAutoCleanupInjectors()`, khi rời khỏi dashboard, tools tự gỡ — AI không còn quyền gọi `exportDashboardReports` nữa.

### Tóm lại một câu

> **WebMCP trong Angular web = cho một AI agent chạy trong trình duyệt "mượn tay" app của bạn** — đọc được signals, điền được form, gọi được services — bằng cách gọi trực tiếp các tool bạn khai báo, thay vì phải giả làm người dùng click/gõ trên UI.

Cái mà Angular mang lại so với MCP server thông thường: **DI + signals + Signal Forms** — tức là AI không chỉ "gọi API" mà còn thao tác đúng vào reactive state thật của giao diện.

> **Tóm gọn 1 câu:** WebMCP cho phép AI agent "mượn tay" app Angular của bạn — đọc signal, điền form, gọi service trực tiếp — thay vì giả làm người dùng click từng nút.

## Cú pháp — API Chính (đều experimental)

Mục này liệt kê 4 API experimental để đăng ký tool ở các phạm vi khác nhau (app, service, form, route). Đọc để biết chức nào dùng ở đâu, chi tiết ví dụ nằm ở mục sau.

| API | Import từ | Mô tả |
|-----|-----------|-------|
| `provideExperimentalWebMcpTools(tools)` | `@angular/core` | Đăng ký tools cho toàn bộ vòng đời app (đăng ký khi init, gỡ khi destroy). Dùng được ở root app providers hoặc route providers |
| `declareExperimentalWebMcpTool(tool)` | `@angular/core` | Đăng ký một tool trong bất kỳ injection context nào (ví dụ trong constructor của service), tự động gỡ khi context bị destroy |
| `provideExperimentalWebMcpForms()` | `@angular/forms/signals` | Root provider bật tính năng implicit Signal Forms tools |
| `withExperimentalAutoCleanupInjectors()` | `@angular/router` | Router feature cho route-scoped tools: tự động gỡ tools khi người dùng điều hướng khỏi route. **Cập nhật v22.2**: router đã stabilize auto-cleanup injectors (`stabilize auto cleanup injectors feature`) — tồn tại song song biến thể không `Experimental` trong tên |

> **Cách đọc bảng này:** chọn API theo phạm vi sống của tool — toàn app thì `provideExperimentalWebMcpTools`, theo service thì `declareExperimentalWebMcpTool`, implicit form thì `provideExperimentalWebMcpForms`, gắn route thì `withExperimentalAutoCleanupInjectors()`.

> **Tóm gọn 1 câu:** Bốn cửa đăng ký tool — app, service, form, route — tất cả đều mang prefix `Experimental` trong tên API, dấu hiệu chính thức rằng chưa phải stable.

### Cấu trúc của một tool

Mục này mô tả một tool gồm những field nào và các lưu ý khi viết `execute`. Đọc để biết Angular lo gì và bạn phải tự validate gì.

Mỗi tool là một **object** gồm 4 field:

> 📄 **Code ví dụ:** [`examples/05-cau-truc-cua-mot-tool.ts`](examples/05-cau-truc-cua-mot-tool.ts)

Điểm đáng chú ý:
- `execute` được gọi **trong injection context** của Injector liên kết, nên bạn có thể gọi `inject(...)` bên trong nó
- Angular suy luận (infer) kiểu TypeScript của tham số `execute` từ `inputSchema`
- `required: ['query']` loại bỏ `undefined` khỏi các tham số đó; `additionalProperties: false` giới hạn args object chỉ gồm các thuộc tính đã liệt kê
- Angular **không tự xác thực** input của agent khớp schema — bạn phải validate ở runtime bên trong `execute`

> **Tóm gọn 1 câu:** Một tool = object 4 field (tên, mô tả, inputSchema, execute) — Angular suy luận kiểu từ schema giúp bạn, nhưng validate runtime thì thuộc trách nhiệm của bạn.

## Ví dụ Code

Mục này đi qua 6 cách đăng ký tool, từ app-level đến implicit tool sinh từ Signal Forms. Đọc theo thứ tự để thấy dần phạm vi đăng ký hẹp dần.

### Đăng ký tool ở App Level — `main.ts`

> 📄 **Code ví dụ:** [`examples/06-ang-ky-tool-o-app-level-main-ts.ts`](examples/06-ang-ky-tool-o-app-level-main-ts.ts)

### Tool trong Route — `routes.ts`

Tool được khai báo trên route sẽ có mặt trong phạm vi của route đó. Kết hợp `withExperimentalAutoCleanupInjectors()` để tools tự gỡ khi điều hướng khỏi route:

> 📄 **Code ví dụ:** [`examples/07-tool-trong-route-routes-ts.ts`](examples/07-tool-trong-route-routes-ts.ts)

> 📄 **Code ví dụ:** [`examples/08-tool-trong-route-routes-ts.ts`](examples/08-tool-trong-route-routes-ts.ts)

### Tool trong Service — `counter.ts`

Dùng `declareExperimentalWebMcpTool` trong constructor để tool gắn với vòng đời của service:

> 📄 **Code ví dụ:** [`examples/09-tool-trong-service-counter-ts.ts`](examples/09-tool-trong-service-counter-ts.ts)

### Tool có tham số + validate runtime

Với tool nhận input, khai báo `inputSchema` bằng JSON Schema và tự validate bên trong `execute`:

> 📄 **Code ví dụ:** [`examples/10-tool-co-tham-so-validate-runtime.ts`](examples/10-tool-co-tham-so-validate-runtime.ts)

### Implicit Tool từ Signal Forms — `user-registration.ts`

Signal Forms có thể **tự sinh một WebMCP tool** từ model của form qua option `experimentalWebMcpTool`:

> 📄 **Code ví dụ:** [`examples/11-implicit-tool-tu-signal-forms-user-registration-ts.ts`](examples/11-implicit-tool-tu-signal-forms-user-registration-ts.ts)

Khi bật implicit tool này, Angular sẽ:

1. Sinh JSON schema từ **giá trị khởi tạo** của model — `firstName: ''`, `age: 0`, `hobbies: ['Web Development']` thành các tham số string/number/string-array
2. Đánh dấu các field là bắt buộc (required) dựa trên validators như `required(...)`
3. Kết nối tool với logic validation của form và `submission.action`, để agent nhìn thấy lỗi validation/submission và có thể tự sửa rồi thử lại

> ⚠️ Ràng buộc: giá trị khởi tạo phải cụ thể (`''`, `0`, `false` — không phải `null`/`undefined`), mảng phải không rỗng, và async validators không được kích hoạt (xử lý trong submission action).

> **Tóm gọn 1 câu:** Implicit tool biến form Signal Forms thành một tool AI gọi được — schema tự sinh từ giá trị khởi tạo, validation và submission cũng kết nối sẵn để AI tự sửa lỗi.

## Flow hoạt động từng bước

Mục này mô tả vòng đời của một tool WebMCP — từ lúc đăng ký tới lúc bị gỡ.

- Vòng đời 5 bước: boot/navigate đăng ký tool vào `navigator.modelContext` → agent đọc name/description/inputSchema → `execute` chạy trong injection context, thao tác thật vào signal/service/form → kết quả quay lại agent → auto-cleanup gỡ tool khi phạm vi chết.

> 📄 **Kịch bản:** [`examples/14-kich-ban-vong-doi-tool-webmcp.txt`](examples/14-kich-ban-vong-doi-tool-webmcp.txt)

> **Tóm gọn 1 câu:** Vòng đời tool: đăng ký theo phạm vi → agent thấy schema → execute chạy trong DI context → result quay về agent → auto-cleanup gỡ khi phạm vi chết.

## Khi nào dùng / chưa nên dùng

**Thử ngay khi:**
- Bạn muốn assistant trong app đọc state thật, điền form Signal Forms, hoặc thao tác tác vụ có cấu trúc
- Prototype tính năng "AI điều khiển UI" không muốn dựng MCP server riêng

**Chưa nên dùng cho production khi:**
- Bạn chưa đọc kỹ ràng buộc experimental (API đổi tên/chữ ký giữa chừng, tên hiện tại đều chứa `Experimental`)
- Tool có tác vụ nhạy cảm mà bạn chưa tự validate input runtime (Angular không validate giúp)

> Lưu ý version: tính năng vào changelog **v22.0.0** (`add provideWebMcpTools`, `export experimental declareWebMcpTool support`); **v22.2.0** bổ sung `support annotations in WebMCP tool declarations` và hard-code `readOnlyHint`/`untrustedContentHint` cho implicit signal-form tools; router auto-cleanup đi kèm được stabilize ở cùng bản 22.2.

> **Tóm gọn 1 câu:** WebMCP là "sân chơi nghiêm túc" cho Angular 22 — đáng thử, nhưng production thì chờ nó hết prefix Experimental.

## Lưu Ý Quan Trọng (Best Practices)

Mục này gom 3 quy tắc tránh "sập hầm" khi dùng WebMCP: trùng tên tool, quên validate, và cách test. Đọc kỹ trước khi thử lên app thật.

1. **Tránh trùng tên tool**: WebMCP yêu cầu tên tool duy nhất — "sẽ ném lỗi nếu cùng một tên tool được đăng ký nhiều lần". Ưu tiên đăng ký ở app providers, route providers hoặc root services; chỉ đặt tools trên component (kể cả implicit form tools) nếu component đó render nhiều nhất một lần
2. **Validate input**: Angular không ngầm xác thực input theo schema — hãy validate ở runtime bên trong `execute`
3. **Testing**: dùng mock như `@mcp-b/webmcp-polyfill` cho unit tests

> **Tóm gọn 1 câu:** Ba nguyên tắc vàng: tên tool phải duy nhất, tự validate input trong `execute`, và test bằng polyfill mock.

## Chạy Demo Project

Mục này hướng dẫn chạy app demo "Smart Thermostat" có sẵn trong thư mục. Đọc để xem từng loại tool hoạt động thật và kiểm chứng auto-cleanup.

Thư mục này là một **Angular 22 app hoàn chỉnh** (`4_webmcp/`) demo tất cả các trường hợp trên.

> 📄 **Code ví dụ:** [`examples/12-chay-demo-project.sh`](examples/12-chay-demo-project.sh)

App demo "Smart Thermostat" gồm:

| Màn hình | Tool được đăng ký | Cách hoạt động |
|---|---|---|
| Home — thermostat | `get_temperature`, `set_temperature` | Đăng ký trong `ThermostatService` qua `declareExperimentalWebMcpTool`; đọc/ghi signal `temperature` thật |
| Home — form | `registerUser` | Implicit tool tự sinh từ Signal Forms qua `experimentalWebMcpTool`; JSON schema suy luận từ model, kết nối validation + submission |
| Dashboard | `exportDashboardReports` | Route-scoped tool trong `providers` của route; tự gỡ khi rời route nhờ `withExperimentalAutoCleanupInjectors()` |
| App level | `greet` | Đăng ký trong `main.ts` qua `provideExperimentalWebMcpTools` |

> **Cách đọc bảng này:** mỗi dòng là một màn hình trong demo — cột Tool đăng ký cho biết AI gọi được gì, cột Cách hoạt động chỉ ra API nào đăng ký nó và sống ở phạm vi nào.

**Cấu trúc file:**

- Sáu file `src/`: `main.ts` (tool app-level), `app.config.ts` (router + auto-cleanup + forms), `app.routes.ts` (tool cho `/dashboard`), `thermostat.service.ts`, `home/home.component.ts` (Signal Forms), `dashboard/dashboard.component.ts` — project Angular thật nằm ngay trong thư mục này, không copy vào `examples/`.

> 📄 **Sơ đồ:** [`examples/15-so-do-cay-thu-muc-src-demo.txt`](examples/15-so-do-cay-thu-muc-src-demo.txt)

**Test với mock WebMCP client**: Trình duyệt thường chưa có `navigator.modelContext`, nên tools sẽ không đăng ký trong dev. Để kiểm chứng vòng đời tool (register → auto-cleanup), inject một mock vào `navigator.modelContext` trước khi app boot:

> 📄 **Code ví dụ:** [`examples/13-chay-demo-project.js`](examples/13-chay-demo-project.js)

Rồi mở `http://localhost:4200/` — console sẽ liệt kê `greet`, `get_temperature`, `set_temperature`, `registerUser`. Vào `/dashboard` thấy thêm `exportDashboardReports`; quay lại Home thấy nó bị gỡ (auto-cleanup).

> **Tóm gọn 1 câu:** Chạy demo là thấy trọn vòng đời tool: đăng ký ở nhiều phạm vi, console liệt kê đủ 4 tool, và rời `/dashboard` là tool tự gỡ.

## Tham khảo
- [Angular WebMCP — Official Docs](https://angular.dev/ai/webmcp)
- [Angular v22.0.0 changelog — WebMCP](https://github.com/angular/angular/releases/tag/v22.0.0) · [v22.2.0 changelog](https://github.com/angular/angular/releases/tag/v22.2.0)
- [Angular v22 Release — angular.dev/events/v22](https://angular.dev/events/v22)
