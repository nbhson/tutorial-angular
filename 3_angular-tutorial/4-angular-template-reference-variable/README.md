# Day 4: Template Variable (ViewChild)

Ngày này nói về cách "chỉ tay" vào một element trong template từ bên trong component bằng template variable (`#`) và `@ViewChild`. Đọc để biết cách đọc giá trị input, list con... trực tiếp từ code.

## Template variable?

Hãy hình dung template variable như việc dán một cái nhãn tên lên đồ đạc trong nhà — từ đó bạn có thể gọi đúng món đồ đó từ bất cứ đâu trong phòng.

> 📄 **Code ví dụ:** [`examples/01-template-variable.html`](examples/01-template-variable.html)

- #demoInput: chính là Template variable (dấu #)
- #demoInput: cũng chính là instance của cái input này
- Khi sử dụng @ViewChild thì Angular sẽ tham chiếu biến mà chúng ta định nghĩa tới element cụ thể

> **Tóm gọn 1 câu:** Dấu `#` gắn nhãn cho element trong template, còn `@ViewChild` là cách component "nhặt" đúng món đồ có nhãn đó về dùng trong code.

## Multiple Child

Mục này nói về trường hợp có nhiều element con cùng lúc — không còn là "một món đồ một nhãn" mà là cả một kệ hàng.

> 📄 **Code ví dụ:** [`examples/02-multiple-child.html`](examples/02-multiple-child.html)

> 📄 **Code ví dụ:** [`examples/03-multiple-child.ts`](examples/03-multiple-child.ts)

- Lúc này chúng ta sẽ có 1 list item input bên trong, và có thể bắt được sự thay đổi thông qua method changes
- Nếu chúng ta đặt bắt kì một child nào bên trong structure thì nó sẽ không hoạt động

> **Tóm gọn 1 câu:** Nhiều element con thì `@ViewChild` cho bạn cả list để bắt thay đổi — nhưng nhớ là đặt query bên trong structural directive thì nó sẽ "im lặng" không hoạt động.

## Template variable hoạt động khi nào?

Mục này giải thích thời điểm Angular "giao đồ" cho bạn — và vì sao đôi khi bạn nhận được `undefined` ở `ngOnInit`.

Nếu selector không nằm trong một structure directive nào thì chúng ta có thể gọi nó là static: true, tức là nó không thay đổi trong suốt thời gian sống của component. Lúc này Angular (v9 trở lên) sẽ chạy phần resolve query result (tiến trình) trước khi chạy Change Detection nên chúng ta có thể truy cập nó ở trong ngOnInit.

Nếu static: false (giá trị mặc định) thì tiến trình trên sẽ chạy sau khi chạy Change Detection nên bạn không thể dùng nó ở ngOnInit mà phải chạy ở ngAfterViewInit.

Ví von cho dễ hình dung: `static: true` giống nhận đồ ngay lúc dọn vào nhà (ngOnInit), còn `static: false` giống đồ được chuyển đến sau — bạn phải chờ đến khi "đồ về đủ" (ngAfterViewInit) mới mở hộp được.

> Và chúng ta chỉ có thể dùng `static: true` nếu element đó không nằm trong bất kỳ structure directive nào như *ngIf *ngFor...

> **Tóm gọn 1 câu:** `static: true` cho bạn query sớm ở `ngOnInit`, nhưng chỉ dùng được khi element không nằm trong `*ngIf`/`*ngFor`; còn lại phải chờ `ngAfterViewInit`.

## Options

Mục cuối nói về mẹo nhỏ nhưng hay: cùng một element nhưng bạn có thể "đọc" nó theo nhiều kiểu khác nhau — như cùng một cuốn sách nhưng mượn bản giấy, bản ebook hay bản audio.

Chúng ta có thể tham chiếu tới cùng một input nhưng có thể đọc được nhiều giá trị khác nhau

- {read: ElementRef}
- {read: ViewContainerRef}

> **Tóm gọn 1 câu:** Với `read`, một element có thể được "bóc" ra nhiều loại tham chiếu khác nhau (`ElementRef`, `ViewContainerRef`...) tùy nhu cầu sử dụng.
