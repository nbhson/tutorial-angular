@Component({ ... })
export class AppComponent {
  constructor(
    private authService: AuthService,
    private userService: UserService
  ) {
    console.log(this.authService.currentUser);
  }
}
