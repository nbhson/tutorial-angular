ngOnChanges(changes: SimpleChanges) {
  // changes.age.currentValue — type: any
  // Không có type safety → runtime errors tiềm ẩn
  const newAge = changes.age.currentValue; // any
}
