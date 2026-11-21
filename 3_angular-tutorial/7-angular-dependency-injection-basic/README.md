# Day 6: Introduction to Dependency Injection in Angular

Ngày này nói về Dependency Injection (DI) — cách các class "xin" đối tượng thay vì tự "nấu" đối tượng. Đọc để hiểu vì sao DI giúp code lỏng lẻo dễ thay đổi hơn là dùng `new` cứng nhắc.

## Dependency Injection

Mục này giới thiệu pattern DI và vị trí của nó trong Angular. Hãy hình dung DI như một nhà bếp trung tâm: thay vì mỗi bàn ăn tự nấu món của mình, các bàn chỉ việc "gọi món" và bếp trung tâm sẽ làm và giao ra.

Dependency Injection (DI) là một pattern rất quan trọng trong lập trình

Hiện nay có rất nhiều Frontend Framework có support DI, Angular sử dụng rất nhiều và nó có riêng một DI framework được thiết kế để đáp ứng được yêu cầu về mặt như kiến trúc hệ thống của Angular.

> **Tóm gọn 1 câu:** DI là "bếp trung tâm" cung cấp đối tượng khi được gọi món, thay vì mỗi class tự lo nấu nướng của riêng mình.

## DI là gì?

Mục này đi qua một ví dụ giỏ hàng thực tế để cho thấy bài toán phụ thuộc giữa các class — rồi so sánh hai cách giải: tự `new` và nhờ container cung cấp.

Giả sử chúng ta đang làm ứng dụng giỏ hàng của một trang thương mại điện tử, thông thường chúng ta có thể tách những phần xử lý business ra thành một class để giảm responsibility của component, cũng như tăng tính reuseable của phần business logic đó.

Lúc này chúng ta có thể có các thành phần như sau:

> 📄 **Code ví dụ:** [`examples/01-di-la-gi.ts`](examples/01-di-la-gi.ts)

Các bạn có thể thấy rằng, class `ProductComponent` của chúng ta bị phụ thuộc vào (depend on) class `CartService`. Khi `ProductComponent` cần call các method của `CartService` chúng ta cần khởi tạo hoặc yêu cầu để lấy về một instance của service đó.

### Khởi tạo bên trong `ProductComponent`

Mục này thử cách "tự nấu": component tự `new` service của mình, và cho thấy hệ quả.

Để khởi tạo instance của một class bên trong một class khác, chúng ta có thể chỉ cần `new` là được.

> 📄 **Code ví dụ:** [`examples/02-khoi-tao-ben-trong-productcomponent.ts`](examples/02-khoi-tao-ben-trong-productcomponent.ts)

Nếu trong trường hợp như trên, rõ ràng chúng ta bị ràng buộc chặt chẽ giữa hai class (Tight Coupling), nếu bạn muốn thay đổi implementation khác của `CartService` thì bắt buộc phải sửa code của `ProductComponent`, và sẽ kéo theo phải test lại cả hai class.

### Injection (Request để lấy về instance)

Mục này giới thiệu cách thứ hai: thay vì tự nấu, bạn "gọi món" — gửi request và chờ container giao instance đến.

Nếu bằng một cách nào đó, chúng ta gửi một request rồi từ một container nào đó sẽ cung cấp instance cho chúng ta thì sao.

> 📄 **Code ví dụ:** [`examples/03-injection-request-e-lay-ve-instance.ts`](examples/03-injection-request-e-lay-ve-instance.ts)

Và chúng ta sẽ có một container có thể biết cách khởi tạo và provide cho các request của các class như sau:

> 📄 **Code ví dụ:** [`examples/04-injection-request-e-lay-ve-instance.ts`](examples/04-injection-request-e-lay-ve-instance.ts)

Lúc này bạn có thể thấy class `ProductComponent` không hề biết gì về các khởi tạo CartService như thế nào. Nó gửi request cho Inversion of Control (đảo ngược sự điều khiển hay đảo ngược sự phụ thuộc, viết tắt là IoC) container, từ đó nó có thể lấy được instance mà nó mong muốn.

Trong trường hợp bạn muốn đổi implementation cũng rất dễ dàng và hoàn toàn không cần viết lại class `ProductComponent`.

Các bạn có thể đoán được mẫu thiết kế trên chính là Dependency Injection, chi tiết hơn đó là constructor injection.

> **Tóm gọn 1 câu:** Thay vì tự `new` và bị dính chặt vào nhau (Tight Coupling), các class gửi "đơn xin" tới DI container — nhờ vậy đổi implementation không phải sửa lại code người dùng.
