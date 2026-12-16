// takeUntilDestroyed - thay cho takeUntil/ngOnDestroy boilerplate (developer preview ở v16)
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

export class ListComponent {
  private destroyRef = inject(DestroyRef);

  constructor() {
    // Cách 1: gọi trong injection context (tự lấy DestroyRef hiện tại)
    this.store.items$.pipe(takeUntilDestroyed()).subscribe();

    // Cách 2: truyền DestroyRef tường minh khi ở ngoài injection context
    // this.store.items$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
  }
}
