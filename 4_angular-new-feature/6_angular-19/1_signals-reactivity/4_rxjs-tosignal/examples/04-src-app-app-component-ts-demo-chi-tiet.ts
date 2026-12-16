import { Component, computed, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [JsonPipe]
})
export class AppComponent implements OnInit {
  arraySubject$ = new Subject<number[]>();
  number = signal<number>(1);

  // Custom equality function — so sánh content của array
  arraysAreEqual = (a: number[], b: number[]): boolean => {
    return a.length === b.length && a.every((val, index) => val === b[index]);
  };

  // toSignal với custom equality
  array = toSignal(this.arraySubject$, {
    initialValue: [1, 2, 3],
    equal: this.arraysAreEqual
  });

  // Computed signal — chỉ chạy lại khi array thực sự thay đổi
  checkComputed = computed(() => {
    console.log('trigger computed');
    return this.array();
  });

  ngOnInit() {
    this.arraySubject$.next([1, 2, 3]); // Không update — giống initialValue
    this.arraySubject$.next([1, 2, 3]); // Không update — giống giá trị trước
    this.arraySubject$.next([1, 2, 4]); // ✅ Update — khác giá trị

    setTimeout(() => {
      this.number.set(2); // Trigger computed riêng
    }, 3000);
  }
}
