// Trước Angular 22 - // và /* */ trong thẻ mở gây lỗi
@Component({
  template: `
    <div
      // Điều này gây lỗi compilation trước v22
      attr1="value1"
    ></div>
  `
})

// Angular 22 - // và /* */ trong thẻ mở giờ hợp lệ
@Component({
  template: `
    <div
      // Giờ đây hợp lệ — document ngay tại binding
      attr1="value1"
      /* block comment cũng hợp lệ */
      [attr2]="value2"
    ></div>
  `
})
