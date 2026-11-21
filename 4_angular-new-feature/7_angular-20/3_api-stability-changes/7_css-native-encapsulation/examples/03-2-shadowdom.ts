@Component({
  selector: 'app-shadow-widget',
  template: `
    <div class="shadow-widget">
      <h3>{{ title() }}</h3>
      <ng-content />
    </div>
  `,
  styles: [`
    /* Shadow DOM encapsulation */
    .shadow-widget {
      border: 2px solid #007bff;
      padding: 16px;
      border-radius: 8px;
    }
    :host {
      display: block;
      margin: 8px;
    }
  `],
  encapsulation: ViewEncapsulation.ShadowDom
})
export class ShadowWidgetComponent {
  title = input<string>('');
}
