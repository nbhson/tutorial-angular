# Angular Architecture

## Đôi điều về Angular 

Mục này là bức tranh tổng thể trước khi mổ xẻ từng bộ phận. Đọc để hình dung một app Angular gồm những thành phần gì và chúng xoay quanh nhau thế nào.

- Angular là một framework để giúp lập trình viên xây dựng các ứng dụng client với HTML và TS
- Việc render HTML templates sẽ được thực hiện bởi Angularized-markup, việc cần làm của 1 developer là viết các component để quản lí template, thêm mới các logic bên trong service, đóng gói component và service thành một module

![a1b02db2-8d40-425f-91e8-6a6193547b5d.webp](a1b02db2-8d40-425f-91e8-6a6193547b5d.webp)

- Dựa vào sơ đồ kiến trúc ta có thể liệt kê ra 8 thành phần của ứng dụng Angular:
  + Module
  + Component
  + Template
  + Metadata
  + Data binding 31:58-35:05
  + Service
  + Directive
  + Dependency Injection

> Ví von cho cả 8 thành phần: component là "diễn viên", template là "kịch bản trên sân khấu", metadata là "thẻ nghề nghiệp" báo đạo diễn (Angular) biết vai gì, service là "đạo cụ", còn DI là "người đưa đạo cụ đến tận tay".

## Module

Mục này nói về cách Angular gom code thành từng "tủ" gọi là module. Đọc để hiểu vì sao mọi app đều cần ít nhất một root module.

- Angular sử dụng hệ thống module, hay còn gọi là Angular modules hoặc NgModules. Mỗi ứng dụng Angular đều phải có ít nhất một module (là root module), thường được quy ước là AppModule. Mỗi module đều sẽ có @NgModule decorator.

> Decorator là design pattern thường được dùng để thay đổi hành vi, chức năng của JS class. Angular cung cấp sẵn nhiều decorators để gắn các metadata vào các class để dễ dàng biết được ý nghĩa và cách thức hoạt động.

### Angular modules vs. JavaScript modules

Đây là chỗ nhiều người mới nhầm: hai loại "module" cùng tên nhưng không họ hàng. Đọc để phân biệt rõ, đừng lẫn lộn khi import.

- Angular module: class với decorator @NgModule, một tính năng trong Angular
- Javascript module: js cũng có hệ thống module để quản lí các js object. Nó hoàn toàn khác biệt và không liên quan tới Angular module system

> Trong JS mỗi file là một module và tất cả những đối tượng định nghĩa trong file đều thuộc module đó. Các module được public ra ngoài bằng từ khóa "export" và các module khác muốn truy cập sử dụng thì dùng từ khóa "import".

> **Tóm gọn 1 câu:** NgModule là "tủ đồ" riêng của Angular để đóng gói tính năng, còn JavaScript module chỉ là cách chia file/import-export của ngôn ngữ — cùng chữ "module" nhưng khác hẳn thế giới.

## Component

Mục này giới thiệu "diễn viên chính" của mọi app Angular.

Một component điều khiển từng chức năng trên màn hình view. Hãy ví von: mỗi component là một diễn viên độc lập — giữ vai của mình, tự quản đạo cụ của mình, và ghép nhiều diễn viên lại thành cả vở kịch (app).

> **Tóm gọn 1 câu:** Component là đơn vị nhỏ nhất điều khiển một mảnh giao diện — app của bạn là tập hợp nhiều component ghép lại.

## Templete 

Mục này ngắn nhưng quan trọng: template là gì trong cặp đôi component-template.

Một template là mã code HTML giúp angular render component.

> **Tóm gọn 1 câu:** Template là "kịch bản" — phần HTML cho biết component sẽ hiển thị lên màn hình thế nào.

## Metadata

Mục này trả lời câu hỏi: Angular làm sao biết một class bình thường là component hay service? Câu trả lời là metadata.

Metadata giúp angular biết cách xử lí các class. Hãy hình dung: một lớp học có nhiều người, ai cũng bình thường như nhau — đến khi ai đó đeo "thẻ tên" thì thầy mới biết ai là lớp trưởng. Metadata chính là cái thẻ tên đó.

Component, service hay module trong angular thực chất cũng chỉ là một class bình thường. Angular sẽ không biết đó là một component, service hay module cho đến khi chúng ta gắn thẻ metadata vào các class này.

Trong TS việc gắn metadata là việc chúng ta sử dụng các decorator (@Component, @Injectable, @NgModule)

Metadata trong @Component giúp angular biết cách lấy những thành phần chính tạo nên một component hoàn chỉnh.

> **Tóm gọn 1 câu:** Không có metadata (decorator) thì class chỉ là class — đeo thẻ vào, Angular mới biết nó là component, service hay module.

## Data binding

Mục này nói về "nhịp chung" giữa template và component — hai bên biết tin cho nhau thế nào.

Data binding, một cơ chế phối hợp nhịp nhàng các thành phần của template với component. Ví von như hai đầu dây điện thoại: component nói (từ class ra view), view cũng nói được ngược lại (từ view vào class), và đôi khi là hai chiều cùng một đường dây.

![dfbd5235-6342-4a1d-9672-f78c941338c1.png](dfbd5235-6342-4a1d-9672-f78c941338c1.png)

> **Tóm gọn 1 câu:** Data binding là đường dây nóng giữa class component và template HTML — dữ liệu đi qua lại nhịp nhàng mà bạn gần như không phải "bàn tay trắng đồng bộ" gì.

## Directives

Mục này nói về "lệnh chỉ huy" cài thẳng vào template.

Angular templete là dynamic. Khi ứng dụng angular thực hiện render template chúng transforms DOM theo các lệnh nhận được từ directive. Ví von: directive như những con dấu chỉ thị dán vào dòng chữ HTML — gặp dấu nào, Angular làm đúng việc đó (thêm bớt phần tử, đổi thuộc tính...).

> **Tóm gọn 1 câu:** Directive là lệnh nhúng trong template để Angular tự tay biến đổi DOM lúc render — template vì thế là "HTML sống", không phải HTML tĩnh.

## Service

Mục này định nghĩa từ được dùng rất rộng trong Angular.

Service là bất kì các giá trị, hàm, class,... là tất cả tính năng cần thiết cho ứng dụng. Nói đời thường: service là "kho công cụ chung" — bất cứ thứ gì component cần mượn để làm việc (dữ liệu, hàm xử lý, cấu hình) đều có thể là một service.

> **Tóm gọn 1 câu:** Service là bất cứ "đồ nghề" nào app cần dùng chung — từ giá trị, hàm đến cả class.

## DI

Mục này giải thích cách Angular "bưng đồ nghề" đến tận nơi cho bạn.

Dependency injection là một cách cung cấp các new instance của một class cùng với các dependencies mà nó cần. Hầu hết các dependencies là services. Ví von: thay vì bạn tự đi mua nguyên liệu nấu ăn, Angular tự bưng nguyên liệu đến tận cửa bếp — bạn chỉ việc nấu. Hỏi gì nhận nấy, đúng thứ đã đăng ký.

> **Tóm gọn 1 câu:** DI là "người giao hàng" của Angular — bạn khai báo cần gì, Angular tự tạo và đưa instance (kèm dependencies của nó) đến tận constructor.