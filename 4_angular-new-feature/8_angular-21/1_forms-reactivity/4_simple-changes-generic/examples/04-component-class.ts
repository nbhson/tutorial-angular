@Component({
  selector: 'app-user-info',
  template: `
    <h2>{{ userName }}</h2>
    <p>Tuổi: {{ age }}</p>
    <button (click)="birthday()">🎉 Sinh nhật!</button>
  `
})
export class UserInfoComponent {
  @Input({ required: true }) userName!: string;
  @Input({ required: true }) age!: number;

  // SimpleChanges<User> — generic type parameter
  ngOnChanges(changes: SimpleChanges<User>) {
    if (changes.age) {
      const newAge = changes.age.currentValue;    // type: number
      const oldAge = changes.age.previousValue;   // type: number

      if (oldAge !== undefined) {
        const diff = newAge - oldAge;
        console.log(`Age increased by ${diff} years`);
      }
    }

    if (changes.userName) {
      const newName = changes.userName.currentValue;  // type: string
      console.log(`Name changed to: ${newName}`);
    }
  }
}
