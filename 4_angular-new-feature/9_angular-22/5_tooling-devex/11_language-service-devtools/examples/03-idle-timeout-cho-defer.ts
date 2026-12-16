@Component({
  selector: 'app-defer-demo',
  template: `
    @defer (on idle; on idle(timeout: 5s)) {
      <app-heavy-chart />
    } @placeholder {
      <p>Đang chờ idle...</p>
    }
  `
})
export class DeferDemoComponent {}
