changePersonName(value: string) {
  this.personForm.name().value.set(value);
  console.log(this.person()); // Tự động cập nhật!
}
