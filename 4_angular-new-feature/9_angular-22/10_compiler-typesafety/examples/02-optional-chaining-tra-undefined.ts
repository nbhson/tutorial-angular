@Component({
  selector: 'app-chain-demo',
  template: `
    <!-- v22: a?.b trả undefined (như JS) thay vì null — code so sánh == null vẫn ổn, === null cần sửa -->
    <span>{{ user()?.name }}</span>
  `
})
export class ChainDemoComponent {
  user = signal<User | null>(null);
}
