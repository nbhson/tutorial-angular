// IDE hiện inlay hints cho signals/pipes trong template — bật trong VS Code settings
@Component({
  selector: 'app-demo',
  template: `
    {{ count() }}
    {{ amount | currency:'USD':'symbol' }}
  `
})
export class DemoComponent {
  count = signal(0);
  amount = signal(100);
}
