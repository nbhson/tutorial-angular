// Bất kỳ giá trị nào cũng có thể set vào form
const form = new FormGroup({
  name: new FormControl(''),
  age: new FormControl(0)
});

form.get('age')?.setValue('abc'); // Không có lỗi compile!
console.log(form.value.age); // any
