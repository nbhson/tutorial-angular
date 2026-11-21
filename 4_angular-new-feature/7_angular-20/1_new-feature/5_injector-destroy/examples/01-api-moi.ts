import { Injector, EnvironmentInjector, inject } from '@angular/core';

const injector = Injector.create({
  providers: [
    { provide: DataService, deps: [] },
  ],
  parent: inject(EnvironmentInjector) // parent phải là EnvironmentInjector
});

const dataService = injector.get(DataService);

// Huỷ bỏ — sau dòng này KHÔNG reuse injector:
injector.destroy(); // Tự động gọi ngOnDestroy cho tất cả services đã tạo
// injector.get(DataService); // ❌ Error: injector đã disposed
