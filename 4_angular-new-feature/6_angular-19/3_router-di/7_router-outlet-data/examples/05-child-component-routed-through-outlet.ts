import { Component, inject, Signal } from '@angular/core';
import { ROUTER_OUTLET_DATA } from '@angular/router';

@Component({...})
export class ChildComponent {
  // Ép kiểu as Signal — khi outlet cha không set [routerOutletData],
  // ROUTER_OUTLET_DATA sẽ là null/undefined nên cần xử lý fallback
  readonly routerOutletData = inject(ROUTER_OUTLET_DATA) as Signal<MyType>;
  // Hoặc an toàn hơn khi data có thể unset:
  // readonly routerOutletData = inject(ROUTER_OUTLET_DATA, { optional: true }) as Signal<MyType | undefined> | null;
}
