// Object spec v18.1+ — return value của phase trước truyền làm tham số cho phase sau (chỉ để tham khảo, không dùng cho v17) — README mục "Parameter Passing Between Phases (v18.1+ object spec — chỉ để tham khảo)"

// v18.1+ (và là cú pháp chuẩn của v20+ với tên afterEveryRender)
afterEveryRender({
  earlyRead: () => measureSomething(),   // trả về E
  write:     (e) => styleSomething(e),   // nhận E từ phase trước
  read:      (w) => verify(w),           // nhận W từ phase gần nhất đã chạy
});
