# Filter

## lowercase / uppercase

Mục này nói về hai bộ lọc `lowercase` và `uppercase`. Đọc để biết cách chuyển chuỗi về toàn chữ thường hoặc toàn chữ IN HOA ngay trong template, không cần viết hàm xử lý.

Bộ lọc `lowercase` chuyển đổi một chuỗi thành chữ thường, bộ lọc `uppercase` chuyển đổi một chuỗi thành chữ in hoa. Hãy hình dung chúng như hai nút trên bàn phím: một nút ép mọi ký tự "buông xuôi" viết thường, nút kia bật Caps Lock — dữ liệu gốc trong controller không bao giờ bị thay đổi, chỉ phần hiển thị là "đội mũ" khác đi.

> {{ lowercase_expression | lowercase }}
> {{ uppercase_expression | uppercase }}

> **Tóm gọn 1 câu:** `lowercase`/`uppercase` giống hai nút phím ép kiểu chữ — chuỗi gốc giữ nguyên, chỉ kết quả hiển thị đổi thành chữ thường hoặc IN HOA theo nút bạn bấm.
