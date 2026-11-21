// Type-safe — không cần cast
ngOnChanges(changes: SimpleChanges<User>) {
  if (changes.age) {
    const newAge = changes.age.currentValue;  // tự động type: number
    const oldAge = changes.age.previousValue; // tự động type: number
    const diff = newAge - oldAge;             // không cần cast
    console.log(`Age increased by ${diff} years`);
  }
}
