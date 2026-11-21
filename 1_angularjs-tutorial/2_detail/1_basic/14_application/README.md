# New application

Mục này dẫn từng bước xây một ứng dụng nhỏ hoàn chỉnh: hiển thị danh sách, thêm và xóa phần tử. Đọc để thấy các directive đã học ghép lại với nhau như thế nào trong thực tế.

- `Step 1`: Để bắt đầu, hãy chọn danh sách mà bạn muốn tạo. Sau đó, sử dụng, controller và ng-repeat directive hiển thị các phần tử của mảng dưới dạng danh sách.

- `Step 2`: Sử dụng text field, trong ứng dụng của bạn với sự trợ giúp của ng-model directive. Trong controller, hãy tạo một hàm có tên addNewSubject và sử dụng giá trị của trường đầu vào addSubject để thêm một chủ đề vào mảng 'name'. Thêm một nút, để thêm một chủ đề mới bằng cách sử dụng lệnh ng-click.

- `Step 3`: Để xóa một chủ đề, hãy tạo một hàm xóa với chỉ mục vì nó là một tham số. Đối với mỗi chủ đề, hãy tạo một mục span và cung cấp cho họ một chỉ thị ng-click để gọi hàm loại bỏ.

- `Step 4`: Các sai sót cần được xử lý cẩn thận.

Hãy hình dung quy trình như dựng một gian hàng ở chợ: Step 1 bày hàng lên kệ (ng-repeat hiển thị mảng), Step 2 mở quầy nhận hàng mới (text field + ng-model + ng-click), Step 3 dọn hàng đã bán (hàm xóa theo chỉ mục), Step 4 là kiểm tra kỹ trước khi khai trương.

> **Tóm gọn 1 câu:** Ứng dụng mẫu đi qua 4 bước: liệt kê mảng bằng ng-repeat, thêm phần tử qua ng-model + ng-click, xóa phần tử theo chỉ mục, và xử lý cẩn thận các sai sót.
