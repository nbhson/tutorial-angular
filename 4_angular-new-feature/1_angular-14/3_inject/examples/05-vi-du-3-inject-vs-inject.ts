// Cách cũ - @Inject() trong constructor
@Component({ ... })
export class OldComponent {
  constructor(
    @Inject('myToken') private token: string,
    @Inject(MY_TOKEN) private myToken: string,
  ) {}
}

// Cách mới - inject() function
@Component({ ... })
export class NewComponent {
  private token = inject<string>('myToken');
  private myToken = inject(MY_TOKEN);
}
