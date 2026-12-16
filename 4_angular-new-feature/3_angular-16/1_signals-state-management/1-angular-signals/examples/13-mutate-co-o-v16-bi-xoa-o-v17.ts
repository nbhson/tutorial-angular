// ⚠️ mutate() - vẫn dùng được ở v16 nhưng KHÔNG nên dùng nữa (bị xóa ở v17)
qtyAvailable = signal([1, 2, 3, 4, 5]);

addQuantity() {
  this.qtyAvailable.mutate(v => v.push(v[v.length - 1] + 1));
}
// mutate() thay đổi array/object bên trong signal trên cùng reference
// → phá vỡ immutability, khó detect thay đổi → bị xóa ở v17 (PR #51821)
