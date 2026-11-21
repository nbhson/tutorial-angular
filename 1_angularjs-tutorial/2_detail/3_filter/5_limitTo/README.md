# Filter

## limitTo

Mục này nói về bộ lọc `limitTo`. Đọc để biết cách cắt một mảng hoặc chuỗi dài xuống đúng số phần tử/ký tự bạn muốn hiển thị.

Bộ lọc `limitTo` của AngularJS được sử dụng để tạo một mảng (hoặc chuỗi) mới chỉ chứa một số phần tử được chỉ định. Hãy hình dung nó như chiếc cốc khi rót nước: bình chứa cả mảng dài, nhưng bạn chỉ rót đúng số ngụm cần — phần còn lại vẫn nằm nguyên trong bình. Chỉ số `begin` cho phép bắt đầu từ đầu hoặc từ cuối (số âm), rất tiện khi làm phân trang "xem thêm".

> {{ limitTo_expression | limitTo : limit : begin }}

> **Tóm gọn 1 câu:** `limitTo` giống chiếc cốc rót nước — mảng nguồn vẫn nguyên, bạn chỉ lấy đúng số phần tử (từ đầu hoặc từ cuối) ra hiển thị.
