@Component({
  selector: 'app-widget',
  template: `
    <div class="widget">
      <h3>{{ title() }}</h3>
      <ng-content />
    </div>
  `,
  styles: [`
    /* Global styles - áp dụng cho toàn app */
    .widget {
      border: 1px solid #ccc;
      padding: 16px;
      border-radius: 8px;
    }
    .widget h3 {
      color: #333;
      margin: 0 0 8px;
    }
  `],
  encapsulation: ViewEncapsulation.None
})
export class WidgetComponent {
  title = input<string>('');
}
