# Unit test 

Mục này là bảng tra nhanh các "matcher" của Jasmine — từ bé kiểm tra dùng để khẳng định giá trị đúng sai. Đọc để biết khi cần kiểm tra điều gì thì gọi đúng matcher nào, thay vì nhớ mặt mũi từng hàm.

## toBe

> Sử dụng .toBe để so sánh các giá trị nguyên thủy hoặc để kiểm tra danh tính tham chiếu của các cá thể đối tượng
- Nó gọi Object.is để so sánh các giá trị, điều này thậm chí còn tốt hơn để kiểm tra so với toán tử bình đẳng nghiêm ngặt ===
- Không sử dụng .toBe với các số dấu phẩy động. Ví dụ: do làm tròn, trong JavaScript 0,2 + 0,1 không hoàn toàn bằng 0,3. Nếu bạn có số dấu phẩy động, hãy thử .toBeCloseTo để thay thế.

Hãy hình dung `toBe` như soát vé: chỉ cho qua khi vé của bạn **đúng tờ đó** (tham chiếu), chứ không phải vé in giống hệt nhưng là tờ khác.

### toBeCloseTo
> Mong đợi giá trị nằm trong một độ chính xác cụ thể của giá trị mong đợi.
- Chủ yếu sử dụng cho số thực

### toBeFalsy
> Mong đợi giá trị thực tế là falsy

### toBeTruthy
> Mong đợi giá trị thực tế là truthy

### toBeGreaterThan
> Mong đợi giá trị thực tế lớn hơn giá trị kỳ vọng.

### toBeGreaterThanOrEqual
> Mong đợi giá trị thực tế lớn hơn hoặc bằng giá trị kỳ vọng.

### toBeLessThan
> Mong đợi giá trị thực tế nhỏ hơn giá trị mong đợi.

### toBeLessThanOrEqual
> Mong đợi giá trị thực tế nhỏ hơn hoặc bằng giá trị kỳ vọng.

### toBeNaN
> Mong đợi giá trị thực tế là NaN

### toBeDefined
> Mong đợi giá trị thực tế được defined. (Không phải undefined)

### toBeUndefined 
> Mong đợi giá trị thực tế là không xác định.

### toBeNull
> Mong đợi giá trị thực tế là null.

### toContain
> Mong đợi giá trị thực tế chứa một giá trị cụ thể.

### toEqual 
> Mong đợi giá trị thực tế bằng với giá trị mong đợi, sử dụng deep equality comparison

Nếu `toBe` là soát vé (so tham chiếu), `toEqual` là soi từng món trong vali — hai vali khác nhau nhưng đồ bên trong giống hệt thì vẫn "bằng nhau".

### toThrow
> Mong đợi một chức năng để ném một cái gì đó.

> **Tóm gọn 1 câu:** Chọn matcher như chọn thước đo: so giá trị nguyên thủy/tham chiếu dùng `toBe`, so nội dung object dùng `toEqual`, số thập phân dùng `toBeCloseTo` — mỗi điều kiện một thước riêng.

## before - after

Mục này nói về các hook chạy trước/sau khi test — như nhạc hiệu mở màn và màn màn của một vở kịch.

### beforeAll
> Chạy một function before trước khi dòng nào trong tệp này chạy

### afterAll
> Chạy một after all kiểm tra trong tệp này đã hoàn thành. Nếu hàm trả về một lời hứa hoặc là một trình tạo

> **Tóm gọn 1 câu:** `beforeAll`/`afterAll` là chuẩn bị và dọn dẹp chung cho cả file — bật tắt một lần thay vì lặp lại ở từng bài test.



## expect(value)
- Hàm mong đợi được sử dụng mỗi khi bạn muốn kiểm tra một giá trị.
- Bạn sẽ hiếm khi gọi là mong đợi của chính nó. Thay vào đó, bạn sẽ sử dụng kỳ vọng cùng với hàm "đối sánh" để khẳng định điều gì đó về giá trị.

Ví von: `expect(value)` là câu "Mình tuyên bố rằng..." — còn matcher (`.toBe`, `.toEqual`...) là phần "...vì nó nên như thế này". Gọi `expect` một mình thì chưa khẳng định được gì.

## .not
- Nếu bạn biết cách kiểm tra điều gì đó, .not cho phép bạn kiểm tra điều ngược lại.

Giống như thêm chữ "không" vào trước câu khẳng định: `expect(x).not.toBe(5)` nghĩa là "tôi khẳng định x **không** phải 5".

## beforeEach
Hàm beforeEach được gọi một lần trước mỗi thông số kỹ thuật trong hàm description() mà nó được gọi


## afterEach
Hàm afterEach được gọi một lần sau mỗi thông số kỹ thuật

Hãy hình dung `beforeEach`/`afterEach` như nhân viên phục vụ: mỗi khách (mỗi test case) đến đều được dọn bàn mới, khách đi rồi lại lau bàn — bảo đảm test nào cũng chạy trên môi trường sạch.

> **Tóm gọn 1 câu:** `beforeEach`/`afterEach` chạy quanh từng test case (dọn bàn cho mỗi khách), còn `beforeAll`/`afterAll` chỉ chạy một lần cho cả file.

## toMatch
Mong đợi giá trị thực tế khớp với một biểu thức chính quy

## toBeDefined
Mong đợi giá trị thực tế được xác định

## toBeDefined
Mong đợi giá trị thực tế là không xác định.