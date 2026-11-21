// 1. set() - đặt giá trị mới trực tiếp (phải tuân thủ type ban đầu)
this.count.set(3);

// 2. update() - tính từ giá trị trước đó
this.count.update(value => value + 1);

// 3. update() với object - luôn tạo object mới bằng spread (immutable)
this.object.update(prev => {
  return { ...prev, name: 'Son', age: 18 };
});
