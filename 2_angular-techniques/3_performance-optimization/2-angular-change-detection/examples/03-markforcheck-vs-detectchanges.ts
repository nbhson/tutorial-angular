import { ChangeDetectorRef } from '@angular/core';

export class ChartComponent {
  private cdr = inject(ChangeDetectorRef);
  data: number[] = [];

  ngOnInit() {
    // ❗ Callback nằm ngoài Zone — Angular "không biết" data đã đổi
    someLegacyLibrary.onUpdate((newData) => {
      this.data = newdata;
      this.cdr.markForCheck(); // ✅ báo cho Angular: "component này cần được qu"
    });
  }
}
