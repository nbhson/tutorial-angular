// Hoặc gọn hơn cho Observable: takeUntilDestroyed (rxjs-interop, developer preview ở v16)
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

export class AppComponent {
  constructor() {
    this.dataService.getData()
      .pipe(takeUntilDestroyed())
      .subscribe(data => console.log(data));
    // takeUntilDestroyed() phải gọi trong injection context,
    // hoặc truyền DestroyRef tường minh: takeUntilDestroyed(this.destroyRef)
  }
}
