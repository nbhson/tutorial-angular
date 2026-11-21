// Service
@Injectable()
export class UserService {
  getUser() {
    return { name: 'John', age: 30 };
  }
}

// Component
@Component({
  selector: 'app-user',
  template: '<p>{{user.name}}, {{user.age}}</p>',
})
export class UserComponent {
  user: { name: string, age: number };

  constructor(private userService: UserService) {
    this.user = this.userService.getUser();
  }
}
