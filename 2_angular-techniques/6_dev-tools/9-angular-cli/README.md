# Angular CLI

## Angular CLI Là Gì?

Mục này trả lời câu hỏi nền tảng: CLI là gì và tại sao phải dùng nó. Đọc trước khi xem danh sách lệnh phía dưới.

Angular CLI là một công cụ được phát triển trên cửa sổ ứng dụng (command line interface) nhằm giúp đỡ việc tạo dự án, quản lí tập tin và nhiều tác vụ khác nhau như test, bundle và deploy dự án một cách nhanh chóng và hiệu quả (nó là một tool chạy các lệnh từ Terminal)

Ví von cho dễ hình dung: nếu dự án Angular là một công trường, CLI chính là đội thầu toàn năng — bạn chỉ việc hô "dựng cho tôi một ngôi nhà" (`ng new`), "thêm cho tôi một căn phòng" (`ng generate`), "vận hành thử" (`ng serve`) và đội thầu lo phần còn lại.

Angular CLI giúp dev tạo được một ứng dụng nhanh hơn, dễ dàng hơn qua những command đơn giản và quan trọng là giúp cho việc mantain/upgrade sau này

> **Tóm gọn 1 câu:** Angular CLI là "đội thầu" gõ hộ bạn mọi việc nặng: tạo project, sinh code, test, build, deploy — bằng vài dòng lệnh gọn gàng.

## Những lệnh trong Angular CLI?

Mục này là "sổ tay lệnh" hàng ngày. Đọc để tra nhanh cú pháp khi cần — không cần học thuộc, dùng quen là nhớ.

- Tạo component: ng g component new-component	
- Tạo directive: ng g directive new-directive
- Tạo pipe: ng g pipe new-pipe
- Tạo service : ng g service new-service
- Tạo class : ng g class new-class
- Tạo guard : ng g guard new-guard
- Tạo interface: ng g interface new-interface
- Tạo enum : ng g enum new-enum 
- Tạo module: ng g module my-module

ng test	test 
ng build --configuration=production	thiết lập môi trường production
ng build --configuration=staging 	thiết lập môi trường staging
ng serve --port 3006 --open	khởi động dự án với cổng 3006

> **Tóm gọn 1 câu:** Nhớ cấu trúc `ng g <loại> <tên>` cho phần sinh code và bốn lệnh `test / build / serve` cho phần vận hành là đủ xoay sở hằng ngày.
