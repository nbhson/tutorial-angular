@Component({
  selector: 'app-widget',
  template: `<div class="widget">...</div>`,
  styles: [`.widget { color: red; }`],
  encapsulation: ViewEncapsulation.None  // Global styles
})
export class WidgetComponent {}

// ❌ Shadow DOM component không hoạt động tốt
@Component({
  selector: 'app-shadow',
  encapsulation: ViewEncapsulation.ShadowDom
})
export class ShadowComponent {}
