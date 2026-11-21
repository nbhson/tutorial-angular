save(user: User) {
  if (!user.valid) {
    return;
  }

  if (user.id) {
    this.data.edit(user);
  } else {
    this.data.create(user);
  }
  
  this.users = this.data.getUsers();
  this.selectedUser = null;
}

