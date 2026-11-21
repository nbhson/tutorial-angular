@Component({
  selector: 'app-widget',
  template: `<div class="widget">...</div>`,
  styles: [`.widget { color: red; }`],
  encapsulation: ViewEncapsulation.None  // Better global styles
})
export class WidgetComponent {}

// ✅ Shadow DOM hoạt động tốt hơn
@Component({
  selector: 'app-shadow',
  encapsulation: ViewEncapsulation.ShadowDom
})
export class ShadowComponent {}
