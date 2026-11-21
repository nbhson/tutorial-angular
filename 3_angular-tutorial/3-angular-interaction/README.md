# DAY 3: ANGULAR INTERACTION

Ngày này nói về cách các component "trò chuyện" với nhau: cha gửi dữ liệu xuống con bằng `@Input`, con bắn sự kiện lên cha bằng `@Output`, kèm cách theo dõi khi dữ liệu thay đổi. Đọc xong bạn sẽ làm được luồng dữ liệu hai chiều giữa cha–con — nền tảng của hầu hết app Angular.

## Phần 1: @Input Decorator

Vậy làm sao để component con nhận dữ liệu từ cha? Câu trả lời là `@Input`. Hãy hình dung component như một cái hộp thư: `@Input` là khe để người khác bỏ thư (dữ liệu) vào.

Để thêm một property cho phép thiết lập progress hiện tại của thanh progress-bar, chúng ta có thể khai báo một property cho class và thêm một móc móc (decorator) như sau:

> 📄 **Code ví dụ:** [`examples/01-phan-1-input-decorator.ts`](examples/01-phan-1-input-decorator.ts)

Đơn giản thế là chúng ta đã có thể báo cho Angular biết rằng, chúng ta cần component này nhận vào một property tên là progress, và giá trị mặc định của nó bằng 0.

> **Tóm gọn 1 câu:** `@Input` là khe nhận dữ liệu của component — cha gắn giá trị vào, con nhận và dùng.

## Phần 2: ngOnInit vs constructor

Mục này giải đáp câu hỏi kinh điển: "nên đặt logic khởi tạo ở constructor hay ngOnInit?". Đọc để biết vì sao hai cái trông giống nhau nhưng thời điểm chạy khác nhau — và sai chỗ này là bug khó tìm đấy.

Khi làm việc các bạn có thể thấy rằng Angular giới thiệu một số method gọi là life-cycle, chúng làm nhiệm vụ gì.

- Theo như lẽ thông thường, con người từ khi sinh ra đến khi chết đi sẽ đều trải qua một số sự kiện trọng đại trong đời, ví du: sinh ra, đầy tháng, sinh nhật hàng năm, kết hôn, chết đi. Tương tự như thế trong ứng dụng Angular sẽ có vòng đời cho các component. Angular được xây dựng xung quanh Component và Directive, ở một thời điểm có thể có 1 component được khởi tạo, một thời điểm khác chúng lại được xóa đi khỏi view, và có một số “sự kiện” khác cũng được xảy ra, do đó Angular cung cấp cho chúng ta một số method mà chúng ta chỉ việc khai báo cho component/directive, còn lại Angular sẽ tự call khi có những sự kiện tương ứng xảy ra.

Ở trong code phía trên, chúng ta được giới thiệu constructor và ngOnInit, vậy chúng giống và khác nhau gì?

- Constructor là hàm tạo của một class, nó là một function đặc biệt mà khi bạn khởi tạo một instance của class thì nó sẽ được tự động chạy, và chỉ chạy duy nhất một lần.
- ngOninit là một life-cycle method, nó sẽ được Angular tự động gọi khi component được khởi tạo, sau khi constructor chạy và sau khi các input đã được binding. Do đó nếu bạn binding cho một property ở template của component cha, thì ở constructor của component con bạn sẽ chưa nhận được giá trị mà bạn đã binding, nhưng ở ngOnInit thì bạn sẽ có thể nhận được.

Ví von cho dễ nhớ: constructor là lúc "vừa chào đời" — chưa kịp nhận quà (input) từ cha; còn ngOnInit là "lễ đầy tháng" — lúc này input đã được giao tận tay rồi.

* Quản lý chu kỳ đời sống (Lifecycle): Constructor được gọi khi một đối tượng mới được tạo ra, nhưng nó không được đảm bảo sẽ được gọi chỉ duy nhất một lần trong quá trình của một thành phần. Điều này có thể gây ra vấn đề nếu bạn cần thực hiện các tác vụ như gửi các yêu cầu HTTP, đăng ký các sự kiện, hoặc thực hiện các tác vụ đồng bộ khác. Thay vào đó, Angular cung cấp các hook chu kỳ đời sống (lifecycle hooks) như ngOnInit, ngAfterViewInit, và ngOnDestroy để bạn có thể thực hiện các tác vụ phù hợp vào thời điểm thích hợp trong chu kỳ đời sống của thành phần.

* Hiệu năng: Constructor của một thành phần được gọi mỗi khi một đối tượng mới được tạo ra, và việc thực hiện các tác vụ phức tạp trong constructor có thể ảnh hưởng đến hiệu năng của ứng dụng của bạn, đặc biệt là trong các thành phần có nhiều đối tượng được tạo ra đồng thời. Việc xử lý các tác vụ phức tạp trong constructor có thể làm gián đoạn quá trình khởi tạo và tạo ra trải nghiệm người dùng không tốt.

* Kiến thức về phụ thuộc: Constructor của một thành phần không nên chứa logic để giải quyết các phụ thuộc của nó, chẳng hạn như gọi các dịch vụ (services) hoặc injectors, vì điều này có thể gây phụ thuộc quá mức (over-injection) hoặc phụ thuộc không đúng cách. Thay vào đó, Angular cung cấp Dependency Injection (DI) để quản lý các phụ thuộc của một thành phần một cách rõ ràng và dễ dàng.

> **Tóm gọn 1 câu:** Constructor chỉ để tạo object "trắng", còn mọi logic khởi tạo cần input thì để dành cho ngOnInit — lúc đó dữ liệu từ cha đã về nơi nhận.

## Phần 3: Thay đổi giá trị của @Input ngOnChanges

Mục này trả lời: validate được `@Input` ở những lần thay đổi sau đầu tiên thì làm thế nào? Đọc để biết hai cách: `ngOnChanges` và getter/setter.

Giả sử trong trường hợp nào đó mà chúng ta không biết người dùng binding những dữ liệu có hợp lệ không (điều này hoàn toàn có thể xảy ra như trường hợp người dùng truyền data kiểu any vào chẳng hạn), và chúng ta muốn validate Input thì có cách nào không?

Lúc này bạn sẽ dễ dàng validate lần đầu tiên ở trong ngOnInit được. Nhưng như thế ở các lần sau ngOnInit không chạy lại thì cũng không phải là giải pháp toàn diện. Đây chính là lúc mà bạn có thể sử dụng life-cycle tiếp theo là ngOnChanges.

ngOnChanges sẽ chạy lại mỗi khi có một input nào bị thay đổi, nó sẽ được tự động gọi bởi Angular, do đó chúng ta có thể validate property progress như sau:

> 📄 **Code ví dụ:** [`examples/02-phan-3-thay-oi-gia-tri-cua-input.ts`](examples/02-phan-3-thay-oi-gia-tri-cua-input.ts)

Nếu ví ngOnInit là soát vé lúc khách vào cửa lần đầu, thì ngOnChanges là nhân viên soát vé đứng cửa suốt buổi — mỗi lần khách ra vào (input thay đổi) là soi lại một lần.

Trong trường hợp bạn không thích dùng ngOnChanges, chúng ta có thể sử dụng getter/setter để làm điều này.

> 📄 **Code ví dụ:** [`examples/03-phan-3-thay-oi-gia-tri-cua-input.ts`](examples/03-phan-3-thay-oi-gia-tri-cua-input.ts)

> **Tóm gọn 1 câu:** Muốn canh chừng input mỗi lần nó đổi giá trị, dùng `ngOnChanges` (hoặc getter/setter) — như soát vé đứng cửa thay vì soát một lần lúc vào cửa.

## Phần 4: @Output Decorator

Mục cuối: chiều ngược lại — component con báo tin lên cha bằng cách nào? Đó là `@Output`. Ví von: `@Input` là cột thư nhận hàng từ cha, còn `@Output` là chuông cửa con bấm để báo cha có việc.

> 📄 **Code ví dụ:** [`examples/04-phan-4-output-decorator.ts`](examples/04-phan-4-output-decorator.ts)

Đó là cách để chúng ta gửi đi một custom event cho component. Giờ đây ở parent component có thể listen vào event trên và tương tác được với nó.

> 📄 **Code ví dụ:** [`examples/05-phan-4-output-decorator.ts`](examples/05-phan-4-output-decorator.ts)

> **Tóm gọn 1 câu:** `@Output` là chuông cửa của component con — con bấm (emit event), cha nghe được và phản hồi.
