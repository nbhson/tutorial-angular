// README mục "Mục này về cái gì?" — trích overload typing mà #48814 thêm vào
// transform của KeyValuePipe (đây là trích declaration tham khảo từ
// keyvalue_pipe.ts, KHÔNG phải demo chạy được: dấu `...` thay chữ ký đầy đủ
// của compareFn; source thật còn giữ các overload cũ với Map/object tổng quát).
//
// Nhờ overload này, với input Partial<User> template type-checking suy
// item.key là 'name' | 'age' và item.value phản ánh đúng kiểu value.
// Đọc tiếp: 02-/03-sau-angular-21-typing-ung-cho-optional-keys (cách dùng),
// 06-flow-bien-dich-qua-overload.txt (nơi overload tham gia).

// keyvalue_pipe.ts — @angular/common, từ v21.0.0
transform<T>(input: T, compareFn?: ...):
  T extends object ? Array<KeyValue<keyof T, T[keyof T]>> : null;
// + overload cũ với Map/object tổng quát vẫn còn
