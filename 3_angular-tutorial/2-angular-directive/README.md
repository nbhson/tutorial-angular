# Day 2: ANGULAR DIRECTIVE

Mục này nói về các "công cụ thay đổi template" của Angular. Đọc để biết directive nào làm gì: structural directive đụng vào cấu trúc DOM (thêm/bỏ phần tử), attribute directive đụng vào hình thức (class, style).

## Phần 1: Structure Directive

Structure directive là những directive có thể làm thay đổi cấu trúc. Cấu trúc này chính là DOM. Ví von: nếu HTML là một sân khấu, structural directive chính là đạo diễn — bảo đạo cụ nào vào sân, đạo cụ nào ra ngoài.

### \*ngIf

Để hiển thị một phần view (template) theo một điều kiện, chúng ta sẽ gắn thêm một property đặc biệt vào một tag, với cú pháp có chứa dấu `* (asterisk)` như sau `*ngIf="expression"`:

> 📄 **Code ví dụ:** [`examples/01-ngif.ts`](examples/01-ngif.ts)

Chỉ cần có thế là chúng ta có thể hiển thị view tùy thuộc vào dữ liệu mà expression trả về. Truthy thì hiển thị, Falsy thì không hiển thị.
Với những directive được cung cấp sẵn (built-in) bởi Angular, giờ đây HTML template của component sẽ rất flexible.
Vậy nếu chúng ta muốn dùng IF-ELSE thì thế nào. Có thể các bạn sẽ nghĩ ngay đến phủ định mệnh đề IF là được ELSE thôi. Điều này hoàn toàn được.

> 📄 **Code ví dụ:** [`examples/02-ngif.html`](examples/02-ngif.html)

Hoặc chúng ta có cách hay ho khác, đó là dùng đến ng-template. Tag ng-template là một tag được cung cấp bởi Angular, nó sẽ lưu trữ một Template được định nghĩa bên trong cặp thẻ mở/đóng của nó. Những gì được định nghĩa bên trong đó sẽ không được hiển thị ra view, nhưng chúng ta có thể sử dụng Template đó để render bằng code. Đoạn code phía trên có thể được chuyển đổi tương đương:

> 📄 **Code ví dụ:** [`examples/03-ngif.html`](examples/03-ngif.html)

#### cấu trúc của \*ngIf với ng-template

Với cú pháp sử dụng dấu `*` ở trên, có thể các bạn sẽ thấy nó khác lạ, nhưng thực tế, nó được gọi là Syntactic sugar (giúp nhìn code dễ hiểu, dễ đọc hơn chẳng hạn) được chuyển đổi sang dạng property binding như sau:

> 📄 **Code ví dụ:** [`examples/04-cau-truc-cua-ngif-voi-ng-template.html`](examples/04-cau-truc-cua-ngif-voi-ng-template.html)

### \*ngFor

> 📄 **Code ví dụ:** [`examples/05-ngfor.ts`](examples/05-ngfor.ts)

Dưới đây là ví dụ về cách sử dụng \*ngFor:

> 📄 **Code ví dụ:** [`examples/06-ngfor.html`](examples/06-ngfor.html)

#### Một số global variable được dùng trong \*ngFor

Khi sử dụng NgForOf, ở mỗi vòng lặp chúng ta sẽ có thể truy xuất đến một số local variable như:

| Term           | Description                                                         |
| -------------- | ------------------------------------------------------------------- |
| \$implicit: T  | Giá trị của phần tử trong danh sách ở lần lặp hiện tại (let author) |
| index: number  | index của lần lặp hiện tại                                          |
| count: number  | số lượng phần tử trong danh sách                                    |
| first: boolean | True nếu đây là phần tử đầu tiên trong danh sách                    |
| last: boolean  | True nếu đây là phần tử cuối cùng trong danh sách                   |
| even: boolean  | True nếu đây là phần tử ở index chẵn                                |
| odd: boolean   | True nếu đây là phần tử ở index lẻ                                  |

> **Cách đọc bảng này:** cột Term là biến bạn có thể dùng ngay trong vòng lặp `*ngFor`, cột Description giải nghĩa biến đó ứng với gì — `$implicit` là phần tử hiện tại, còn lại là thông tin "vị trí" của phần tử đó.

Để truy xuất được những biến trên chúng ta chỉ cần gọi chúng như sau:
Đối với \$implicit nó sẽ được gắn cho biến mà chính chúng ta khi khai báo let something of xxx, lúc này something = `\$implicit`.
Đối với các biến khác, chúng ta chỉ cần dùng cú pháp sau:

> 📄 **Code ví dụ:** [`examples/07-mot-so-global-variable-uoc-dung-trong-ngfor.html`](examples/07-mot-so-global-variable-uoc-dung-trong-ngfor.html)

Lúc này biến `idx = index`, và `total = count`. Tương tự đối với các biến còn lại.

#### Cấu trúc của \*ngFor với ng-template

Với cấu trúc dùng dấu sao (\*) như trên chúng ta có thể chuyển đổi tương ứng về dạng ng-template và property binding như sau:

> 📄 **Code ví dụ:** [`examples/08-cau-truc-cua-ngfor-voi-ng-template.html`](examples/08-cau-truc-cua-ngfor-voi-ng-template.html)

### Sử dụng nhiều structure trên cùng một element

Trong nhiều trường hợp, bạn có thể cần kiểm tra một dữ liệu nào đó trong vòng lặp, nếu bạn đặt ngIf và ngFor trên cùng một phần tử thì nó sẽ không work. Liệu có cách nào khác không?
Câu trả lời đó là bạn không thể đặt nhiều hơn một structure directive lên một phần tử được. Hãy thử xem ví dụ sau:

> 📄 **Code ví dụ:** [`examples/09-su-dung-nhieu-structure-tren-cung-mot-element.ts`](examples/09-su-dung-nhieu-structure-tren-cung-mot-element.ts)

Rõ ràng là chúng ta không đặt for và if vào cùng một hàng được. Vậy nên giải pháp lúc này là tách chúng ra, và sử dụng một tầng wrapper nữa.
Ví dụ:

> 📄 **Code ví dụ:** [`examples/10-su-dung-nhieu-structure-tren-cung-mot-element.html`](examples/10-su-dung-nhieu-structure-tren-cung-mot-element.html)

Giả sử nếu bạn không được phép hoặc không muốn sinh ra một div thừa thì sao? Chúng ta có thể convert NgIf về dạng ng-template như buổi trước hoặc dùng ng-container để dùng:

> 📄 **Code ví dụ:** [`examples/11-su-dung-nhieu-structure-tren-cung-mot-element.html`](examples/11-su-dung-nhieu-structure-tren-cung-mot-element.html)

> **Tóm gọn 1 câu:** Structural directive là "đạo diễn" sắp xếp DOM (`*ngIf` hiện/ẩn, `*ngFor` lặp), chỉ được một đạo diễn trên mỗi phần tử — cần cả hai thì tách tầng wrapper hoặc dùng `ng-container`.

## Phần 2: Attribute directive

Khác với structural directive đụng vào "ai được lên sân khấu", attribute directive chỉ thay đổi "trang phục" của phần tử đã có sẵn: class, style.

### Class binding

Trong các ứng dụng thực tế, có thể chúng ta cần thay đổi (thêm, xóa) một số class tùy thuộc vào một số điều kiện nào đó.
Ví dụ, nếu chúng ta đang chọn một tab nào đó để hiển thị, thì tab đó sẽ có thêm class tab-active, các tab khác sẽ không có. Lúc này chúng ta sẽ sử dụng cú pháp:

> 📄 **Code ví dụ:** [`examples/12-class-binding.html`](examples/12-class-binding.html)

Nhìn qua thì nó chỉ là property binding, với giá trị của isTabActive trả về true thì classList của div đó sẽ tồn tại class tab-active, còn nếu trả về false thì sẽ không tồn tại.
Ngoài cú pháp trên chúng ta có thể dùng:

> 📄 **Code ví dụ:** [`examples/13-class-binding.html`](examples/13-class-binding.html)

Với classExpr có thể là string, array string hoặc object – nếu key nào của object là truthy thì sẽ thêm vào, nếu falsy thì sẽ xóa đi.
Ví dụ các dạng của classExpr:

| Type         | Value                                |
| ------------ | ------------------------------------ |
| String       | `"my-class-1 my-class-2 my-class-3"` |
| Array String | `['foo', 'bar']`                     |
| Object       | `{foo: true, bar: false}`            |

> **Cách đọc bảng này:** bảng liệt kê 3 kiểu dữ liệu `classExpr` nhận được (string, array, object) — kiểu object tiện nhất vì mỗi key tự bật/tắt class theo giá trị true/false.

Tương tự với class binding chúng ta có thể sử dụng ngClass, nhưng hiện tại cũng có thể nói rằng ngClass không có gì khác biệt với [class]=”classExpr”. Và cách sử dụng Class Binding vẫn được khuyến cao sử dụng hơn ngClass

### Style binding

Có thể khi cần thiết, chúng ta cần binding cho style property (inline style), lúc này chúng ta có thể sử dụng Style binding.
Cấu trúc của style binding như sau:
[style.property]=”expression”
Với expression sẽ tính toán về các giá trị kiểu string | undefined | null
Ví dụ:

> 📄 **Code ví dụ:** [`examples/14-style-binding.html`](examples/14-style-binding.html)

Tiếp theo là cú pháp kèm theo unit: `[style.property.unit]=”expression”`

Với expression sẽ tính toán về các giá trị kiểu `number | undefined | null`
Ví dụ:
`[style.height.%]="containerHeight"`

Cuối cùng là cú pháp dạng:
`[style]="styleExpr"`

Với styleExpr là một trong các dạng:

| Type         | Value                                                                                                   |
| ------------ | ------------------------------------------------------------------------------------------------------- |
| String       | `"width: 100%; height: 100%"`                                                                           |
| Array String | `['width', '100px']`                                                                                    |
| Object       | <code>{[key: string]: string &#x7c; undefined &#x7c; null} như {width: '100px', height: '100px'}</code> |

> **Cách đọc bảng này:** tương tự bảng class binding nhưng cho style — ba kiểu giá trị `styleExpr` nhận được; object là kiểu linh hoạt nhất vì gán nhiều style cùng lúc.

Có một directive tương tự là ngStyle với cách dùng gấn giống thế, trong hầu hết các trường hợp, chúng ta được khuyến cáo sử dụng style binding thay thế.
Lưu ý rằng, một style property có thể dùng cả kiểu dash-key hoặc camelCase, ví dụ font-size hoặc fontSize đều được.

> **Tóm gọn 1 câu:** Attribute directive là "thợ trang điểm" cho phần tử — `[class]` và `[style]` bật tắt class/style theo điều kiện, và nên dùng thay cho `ngClass`/`ngStyle` cũ.
