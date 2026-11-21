@Component({
  selector: 'app-themed',
  template: `
    <div class="themed">
      <h3>{{ title() }}</h3>
      <ng-content />
    </div>
  `,
  styles: [`
    .themed {
      background: var(--widget-bg, #fff);
      color: var(--widget-color, #333);
      border: 1px solid var(--widget-border, #ccc);
      padding: 16px;
      border-radius: 8px;
    }
  `],
  encapsulation: ViewEncapsulation.ShadowDom
})
export class ThemedComponent {
  title = input<string>('');
}
