@Component({
  selector: "app-hello",
  template: `
    <h2>Hello there!</h2>
    <h3>Your name: {{ user.name }}</h3>
    <p>Your name: {{ user.age }}</p>
    <div *ngIf="user.age >= 13">Bạn có thể xem nội dung PG-13</div>
  `,
})
export class HelloComponent {
  user = {
    name: "Son Nguyen",
    age: 30,
  };
}
