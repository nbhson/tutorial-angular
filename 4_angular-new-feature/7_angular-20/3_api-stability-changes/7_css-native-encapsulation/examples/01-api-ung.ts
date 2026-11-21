import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-widget',
  template: `<div class="widget">...</div>`,
  styles: [`.widget { color: red; }`],
  // Có từ lâu — không phải mới v20:
  encapsulation: ViewEncapsulation.Emulated, // default
  // encapsulation: ViewEncapsulation.None,  // global — có từ lâu
  // encapsulation: ViewEncapsulation.ShadowDom, // có từ lâu
  // Mới quanh v20 (experimental): IsolatedShadowDom
})
export class WidgetComponent {}
