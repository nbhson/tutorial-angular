# Service


# Đặt vấn đề

Mục này trả lời câu hỏi "tại sao cần service". Đọc để hiểu căn gốc trước khi xem cách dùng ở phần sau.

**Tại sao cần sử dụng các services?**

- Trong Angularjs để tối ưu hiệu năng cũng như bộ nhớ, Controller chỉ được khởi tạo khi cần và bị hủy đi khi không cần, nói cách khác mỗi lần thay đổi router hoặc reload thì controller mới được gọi.
- Chúng ta cần một method để lưu trữ dữ liệu trong suốt vòng đời của application và giao tiếp thông qua controller một cách nhất quán.

Ví von: Controller giống như nhân viên ca từng ca làm việc — hết ca là về, mọi tờ ghi chú trên bàn bị dọn sạch. Muốn có một cuốn sổ cái nằm yên tại quầy để ai lên ca cũng đọc được, bạn cần service.

> **Tóm gọn 1 câu:** Controller sống ngắn và bị hủy liên tục, nên cần service làm "sổ cái" giữ dữ liệu bền vững xuyên suốt ứng dụng.

# Nội dung

Mục này giới thiệu service là gì, các built-in service thông dụng, và cách tự tạo service. Đọc để nắm công cụ giao tiếp dữ liệu nhất quán giữa các controller.

## Service là gì?

- Service là một singleton object được khởi tạo 1 lần duy nhất cho mỗi ứng dụng(app).
- Service cung cấp các phương thức lưu trữ dữ liệu xuyên suốt vòng đời của ứng dụng và cung cấp phương thức truy xuất dữ liệu thông qua controller một cách nhất quán.

Hãy hình dung singleton như một cây ATM duy nhất trong tòa nhà: mọi người cùng rút/nạp qua đúng một máy, nên số dư luôn nhất quán — không ai mang theo chiếc ATM riêng của mình.

> **Tóm gọn 1 câu:** Service là singleton object sống suốt vòng đời ứng dụng, khởi tạo đúng một lần để lưu trữ và trao đổi dữ liệu nhất quán giữa các controller.

## Built-in service

AngularJs cung cấp khoảng 30 built-in services. Mỗi service lại đáp ứng một nhiệm vụ nhất định.

Giống như bộ dụng cụ lắp ráp sẵn: thay vì tự rèn từng con vít, bạn chọn đúng dụng cụ có sẵn cho từng việc — dưới đây là 3 dụng cụ được dùng nhiều nhất.

### $http service

> $http là một service phổ biến trong AngularJs dùng để tạo các ajax request lên server.

> 📄 **Code ví dụ:** [`examples/01-http-service.js`](examples/01-http-service.js)

### $location

> $location một service mà AngularJs cung cấp dùng để parse url trên address bar hoặc tạo một url mới cho application.

> 📄 **Code ví dụ:** [`examples/02-location.js`](examples/02-location.js)

### $filter

- Filters là các thành phần phổ biến được sử dụng trên các view để format hoặc lọc dữ liệu trước khi display với các function như: currency, filter, orderBy, date, limitTo, …
- Nhưng đôi khi chúng ta cũng muốn sử dụng các filter này trong angular controller. Để thực hiện điều này chúng ta cần inject $filter service vào trong controller

> 📄 **Code ví dụ:** [`examples/03-filter.js`](examples/03-filter.js)

> **Tóm gọn 1 câu:** AngularJS có sẵn khoảng 30 built-in service — `$http` để gọi server, `$location` để làm việc với URL, `$filter` để format/lọc dữ liệu ngay trong controller.

## Cách tạo một service

Có 3 đường để tự tay tạo service, mỗi đường một "cửa" vào cùng một ngôi nhà:

- Sử dụng `service()` method
- Sử dụng `factory ()` method
- Sử dụng `provider()` method

## Sự khác nhau giữa service() method và factory() method: 

> **Tóm gọn 1 câu:** Tự tạo service có 3 cách — `service()`, `factory()` và `provider()` — cùng đưa tới một singleton object như 3 cánh cửa của cùng một ngôi nhà.
