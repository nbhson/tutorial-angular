addUserByUpdateReference() {
  this.users = [...this.users, this.newUser];
  this.newUser = new User();
}
