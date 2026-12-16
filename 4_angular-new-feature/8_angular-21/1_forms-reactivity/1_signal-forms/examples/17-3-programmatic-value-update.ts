// Cập nhật form field programmatically
this.productForm.name().value.set('Updated Product Name');

// Đọc giá trị hiện tại
console.log(this.productForm.name().value());

// Kiểm tra validation
console.log(this.productForm.name().errors());

// Kiểm tra toàn bộ form
console.log(this.productForm().invalid());
