// ✅ Cách mới — RouterOutletData
// Parent
<router-outlet [routerOutletData]="fighterIds()" />

// Child
readonly data = inject(ROUTER_OUTLET_DATA);
