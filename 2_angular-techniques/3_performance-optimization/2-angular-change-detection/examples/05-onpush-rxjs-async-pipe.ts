private userService = inject(UserService);
users = this.userService.users(); // signal — tự track, không cần async pipe
