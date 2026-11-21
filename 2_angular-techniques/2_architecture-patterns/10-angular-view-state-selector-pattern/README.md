# View State Selector  - Angular design pattern

> 📄 **Code ví dụ:** [`examples/01-view-state-selector-angular-design-pattern.html`](examples/01-view-state-selector-angular-design-pattern.html)

Đoạn code trên có một main view container, với một số điều kiện để xác định state, một loader template và một khối lệnh xử lí lỗi. Hãy hình dung component như một màn hình ATM: có lúc đang xử lý (quay số), có lúc báo lỗi, có lúc hiển thị kết quả — mỗi lúc một "cảnh" khác nhau.

> View State Selector là một pattern ràng buộc component state với view template tương ứng. Nói cách khác, nó sẽ tự động inject view template vào một component state cụ thể.

Ví dụ: một component phụ thuộc vào dữ liệu được lấy bởi một yêu cầu HTTP, sẽ bắt đầu với trạng thái loading, sau đó tùy thuộc vào trạng thái đã giải quyết (lỗi hoặc thành công) nó sẽ chuyển sang chế độ xem chính (main view) hoặc chế độ xem lỗi.

> **Tóm gọn 1 câu:** View State Selector là "kịch bản sân khấu" — state của component đổi thì template tương ứng tự được dựng lên, không cần if/else rải rác.

![pasted.png](src/assets/pasted.png)

## Pattern usage

Mục này cho thấy pattern dùng trong template thực tế như thế nào. Đọc để so sánh nó với `ngSwitchCase` quen thuộc.

Việc sử dụng "View State Selector" pattern hơi giống với ngSwitchCase. Cung cấp một state đầu vào và render template phù hơp với state đã cung cấp. Khác biệt nằm ở chỗ: thay vì bạn tự viết các điều kiện rẽ nhánh, pattern này "đóng gói" chúng lại một chỗ — giống như chuyển kênh TV: bấm nút là có ngay màn hình tương ứng, không phải đi tua từng kênh bằng tay.

> 📄 **Code ví dụ:** [`examples/02-pattern-usage.html`](examples/02-pattern-usage.html)

Trong ví vụ trên, state được biểu diễn bằng view$ observable với 3 trạng thái: main, error và loading. Mỗi trạng thái được liên kết với 1 template sẽ được render theo giá trị view$.

Có một vài tình huống mà pattern này sẽ có lợi hơn so với việc sử dụng ngSwitchCase:
- Pattern này có thể được sử dụng để giảm mã bảng soạn sẵn của các điều kiện xác định mẫu hoạt động (chế độ xem). Các điều kiện này được đóng gói trong viewContainer
- Điều này có thể được thực hiện bằng cách sử dụng đồng thời cả loading state và main view (data).
- Nói chung pattern này sáng cửa hơn cho những states phức tạp, có thể gọi nó là state machine (bộ máy trạng thái)

> **Tóm gọn 1 câu:** Khi state của bạn bắt đầu giống một "máy có nhiều nút chế độ" thay vì đúng/sai đơn giản, View State Selector giúp gom hết logic rẽ nhánh vào một chỗ gọn gàng.

## Pattern Implementation

Mục này đi vào phần "bên trong máy": cách định nghĩa các state view để pattern dùng lại được ở nhiều component. Đọc để hiểu ba state cơ bản: Loading, Data, Error.

**The View in "View State Selector"**

Để đạt được mục tiêu về một pattern có thể sử dụng lại, chúng ta cần bắt đầu bằng cách xác định một giao diện để lưu trữ các state view (trạng thái chế độ xem). Nói chung view là một object đại diện cho các state. 

- **Loading**: là state (trạng thái) trước khi yêu cầu bất đồng bộ được xử lí. Lúc này state sẽ inject *Loader* template
- **Data**: Khi xử thành công, data sẽ được ánh xạ vào *main* template
- **Error**: Nếu yêu cầu thất bại *error* state sẽ chứa lý do lỗi, lúc này error template sẽ được hiển thị

> **Tóm gọn 1 câu:** Ba state nền tảng — Loading (đang nấu), Data (món ra), Error (bếp báo hỏng) — mỗi state gắn với đúng một template để hiện ra.
