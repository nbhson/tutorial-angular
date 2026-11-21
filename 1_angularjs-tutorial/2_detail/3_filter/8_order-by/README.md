# Filter

## orderBy

Mục này nói về bộ lọc `orderBy`. Đọc để biết cách sắp xếp một mảng theo biểu thức bạn chọn — tăng dần hay giảm dần, theo một hay nhiều tiêu chí.

Bộ lọc `orderBy` của AngularJS được sử dụng để sắp xếp một mảng dựa trên biểu thức được cung cấp. Hãy hình dung xếp hàng theo chiều cao: cả lớp đứng lộn xộn, thầy hô "sắp theo chiều cao tăng dần" (hoặc giảm dần nếu đảo chiều qua tham số `reverse`) — hàng lập tức ngay ngắn, còn mảng gốc trong bộ nhớ vẫn không bị xáo trộn.

> {{ orderBy_expression | orderBy : expression : reverse }}

> **Tóm gọn 1 câu:** `orderBy` giống xếp hàng theo chiều cao — mảng được sắp lại theo biểu thức bạn chọn (tăng/giảm dần), bản gốc không bị động vào.
