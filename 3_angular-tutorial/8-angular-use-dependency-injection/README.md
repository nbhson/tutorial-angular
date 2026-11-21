# Day 8: Dependency Injection trong Ứng Dụng Angular

> Dependency Injection là một trong 5 nguyên lý của SOLID

Ngày này đi sâu vào cách DI vận hành trong Angular: Injector, Provider, Dependency là gì, và các kiểu cấu hình provider (value, alias, factory, multiple...). Đọc để cấu hình dependency đúng cách trong app thật.

## DI trong Angular

Mục này chốt lại khái niệm DI trong bối cảnh Angular. Ví von: Angular giống một người quản gia — bạn cứ khai báo mình cần gì, người quản gia sẽ tự tìm và đưa đúng món đó vào tay bạn.

- DI là một kỹ thuật cho phép các đối tượng được cung cấp (hoặc "inject") vào một đối tượng khác một cách tự động.
- Angular sử dụng một trình quản lý DI để cung cấp các đối tượng cho các component, service và các đối tượng khác.

> DI giúp tăng tính khả dụng và dễ bảo trì của mã, bằng cách tách biệt các đối tượng phụ thuộc.

> **Tóm gọn 1 câu:** DI trong Angular là "người quản gia" tự cung cấp phụ thuộc cho component/service — bạn khai báo nhu cầu, phần còn lại Angular lo.

## Các thành phần chính

Mục này bóc tách bộ máy DI thành 3 nhân vật chính. Hãy hình dung một nhà hàng: Injector là đầu bếp, Provider là công thức nấu, Dependency là món ăn được giao ra bàn.

DI trong Angular bao gồm 3 thành phần sau đây

- `Injector` (container trong tsyringe): có trách nhiệm tạo đối tượng cung cấp service và inject chúng vào Consumer
- `Provider` (register trong tsyringe): giống như một công thức để Injector có thể biết làm thế nào để tạo một instance của một phụ thuộc.
- `Dependency`: là một đối tượng được inject (khởi tạo) vào component (đôi tượng đó có thể là service, function,... nào đó)

![DI.png](src/assets/DI-angular.png)

### @Injectable() và @Inject()

Mục này nói về hai decorator thường ngày nhất khi làm việc với DI: một cái "dán nhãn" class có thể được cung cấp, một cái "chỉ đích danh" dependency cần lấy. Hình dung `@Injectable()` là giấy chứng nhận bếp đạt chuẩn (đủ điều kiện vào hệ thống cung ứng), còn `@Inject()` là phiếu gọi món ghi rõ tên món.

- `@Injectable()`:
  - **Được sử dụng để khai báo một class có thể được inject thông qua bởi DI**.
  - Khi một class được đánh dấu với @Injectable(), Angular sẽ tạo ra một instance của class đó khi cần thiết.
  - Để sử dụng một service, chúng ta cần đưa nó vào constructor của một component hoặc một service khác và Angular sẽ tự động cung cấp instance của service đó.
  - `providerIn`:
    - `platform`: dùng cho micro-frontend
    - `any`: mỗi module con bên trong modules cha sẽ có một instance khác nhau
    - `root`: cả toàn bộ ứng dụng chỉ có một instance

> 📄 **Code ví dụ:** [`examples/01-injectable-va-inject.ts`](examples/01-injectable-va-inject.ts)

- `@Inject()`:
  - **Được sử dụng để yêu cầu một dependency cụ thể được cung cấp cho một class thông qua DI.**
  - Thông thường, Angular có thể tự động xác định loại dependency mà một class cần, nhưng trong một số trường hợp, chúng ta **cần chỉ định rõ ràng** loại dependency để sử dụng.

> 📄 **Code ví dụ:** [`examples/02-injectable-va-inject.ts`](examples/02-injectable-va-inject.ts)

> **Tóm gọn 1 câu:** `@Injectable()` dán nhãn "class này có thể cung cấp", còn `@Inject()` là phiếu gọi món khi bạn cần chỉ đích danh dependency — thay vì để Angular đoán.

### Provider in-depth

Mục này nói về các cách cấu hình Provider — tức là đổi "công thức nấu" mà không đổi "tên món". Bạn cần mục này khi muốn thay implementation, giả dữ liệu test, hay cấu hình theo môi trường.

Chúng ta đã sử dụng provider với cấu trúc của một object với các key provide và useClass như sau.

> 📄 **Code ví dụ:** [`examples/03-provider-in-depth.ts`](examples/03-provider-in-depth.ts)

Ngoài cách trên chúng ta có thể sử dụng một số cách dưới đây:

#### Sử dụng value

> 📄 **Code ví dụ:** [`examples/04-su-dung-value.json`](examples/04-su-dung-value.json)

> 📄 **Code ví dụ:** [`examples/05-su-dung-value.ts`](examples/05-su-dung-value.ts)

#### Sử dụng alias

Có nhiều token có thể cùng sử dụng một token đã có.

> 📄 **Code ví dụ:** [`examples/06-su-dung-alias.ts`](examples/06-su-dung-alias.ts)

#### Sử dụng factory

> 📄 **Code ví dụ:** [`examples/07-su-dung-factory.ts`](examples/07-su-dung-factory.ts)

#### Overrides Provider

> 📄 **Code ví dụ:** [`examples/08-overrides-provider.ts`](examples/08-overrides-provider.ts)

- Kết quả cuối cùng của API_ENDPOINT là: 'http://blog2.com/'
- Từ Angular 4 trở đi chúng ta sử dụng InjectionToken để giải quyết vấn đề

> 📄 **Code ví dụ:** [`examples/09-overrides-provider.ts`](examples/09-overrides-provider.ts)

#### Multiple Provider

Mục này giải quyết nhu cầu ngược lại: một token nhưng muốn nạp nhiều giá trị cùng lúc — như một suất ăn kèm nhiều món, thay vì chỉ chọn một.

Trong trường hợp bạn muốn một token có thể có nhiều value, lúc này bạn có thể sử dụng multiple như sau:

> 📄 **Code ví dụ:** [`examples/10-multiple-provider.ts`](examples/10-multiple-provider.ts)

### Các khái niệm liên quan:

- `Inversion of control container`: cách để quản lý container các instance
- `Tsyringe`: thư viện build hệ thống DI trong Angular (thư viện Inversion of control container của microsoft)

> **Tóm gọn 1 câu:** DI trong Angular xoay quanh bộ ba Injector–Provider–Dependency: Provider là công thức, Injector là đầu bếp, còn bạn chỉ việc "gọi món" qua constructor.
