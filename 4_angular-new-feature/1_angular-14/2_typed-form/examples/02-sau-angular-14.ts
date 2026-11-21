// FormControl với type safety
const form = new FormGroup({
  name: new FormControl(''),
  age: new FormControl(0)
});

form.get('age')?.setValue('abc'); // ❌ Compile error!
console.log(form.value.age); // number | null
