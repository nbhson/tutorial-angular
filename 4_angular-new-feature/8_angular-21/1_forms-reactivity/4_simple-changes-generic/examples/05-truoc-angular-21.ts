// Không có type safety
ngOnChanges(changes: SimpleChanges) {
  if (changes.age) {
    // TypeScript không biết age là number
    // Cần cast thủ công
    const newAge = changes.age.currentValue as number;
    const oldAge = changes.age.previousValue as number;
    const diff = newAge - oldAge;
    console.log(`Age increased by ${diff} years`);
  }
}
