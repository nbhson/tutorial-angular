ngOnChanges(changes: SimpleChanges<User>) {
  // changes.age.currentValue — type: number ✅
  // Compile-time error nếu accessed sai type
  const newAge = changes.age.currentValue; // number
}
