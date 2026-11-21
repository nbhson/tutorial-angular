# Filter

## date

Mục này nói về bộ lọc `date`. Đọc để biết cách biến một giá trị ngày giờ "thô" thành chuỗi ngày đúng khổ bạn muốn hiển thị cho người dùng.

Bộ lọc ngày AngularJS được sử dụng để chuyển đổi một ngày thành một định dạng được chỉ định. Ví von: giống như bạn gửi ảnh gốc cho tiệm in — ảnh gốc không đổi, chỉ là tiệm in ra đúng khổ bạn yêu cầu. Khi định dạng ngày không được chỉ định, định dạng ngày mặc định là 'MM' d, yyyy’.

> {{ date | date : format : timezone }}

**Some common values used in format are as follow:**

'yyyy' – define year ex. 2019
'yy' – define year ex. 19
'y' – define year ex. 2019
'MMMM' – define month ex. April
'MMM' – define month ex. Apr
'MM' – define month ex. 04
'dd' – define day ex. 09
'd' – define day ex. 9
'hh' – define hour in AM/PM
'h' – define hour in AM/PM
'mm' – define minute
'm' – define minute
'ss' – define second
's' – define second

Cách đọc danh sách này: bên trái là token bạn ghép vào chuỗi `format` (chữ hoa = dạng đầy đủ, chữ thường = dạng rút gọn, hai chữ = đệm số 0), bên phải "ex." là ví dụ kết quả tương ứng. Ghép các token lại thì được đúng định dạng bạn cần, ví dụ `'dd/MM/yyyy'`.

**Some predefined values for format are as follow:**

'short' – equivalent to 'M/d/yy h:mm a'
'medium' – equivalent to 'MMM d, y h:mm:ss a'
'shortDate' – equivalent to 'M/d/yy' (5/7/19)
'mediumDate' – equivalent to 'MMM d, y' (May 7, 2019)
'longDate' – equivalent to 'MMMM d, y' (May 7, 2019)
'fullDate' – equivalent to 'EEEE, MMMM d, y' (Tuesday, May 7, 2019)
'shortTime' – equivalent to 'h:mm a' (2:35 AM)
'mediumTime' – equivalent to 'h:mm:ss a' (2:35:05 AM)

Cách đọc danh sách này: đây là các "khổ in sẵn" — tên bên trái truyền thẳng vào `date` filter, phần sau "equivalent to" cho biết nó rút gọn của tổ hợp token nào.

> **Tóm gọn 1 câu:** `date` như tiệm in ảnh — bạn đưa ngày "thô" và chọn khổ format, nó in ra đúng kiểu trình bày; không chọn khổ thì theo mặc định.