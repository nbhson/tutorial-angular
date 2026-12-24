// "valueChange" là output ẨN. Ẩn nghĩa là: bạn không phải khai báo — KHÔNG phải không bắt được.
// File này trả lời đúng câu hỏi: "nếu Angular tự sinh output thì làm sao mình bắt?"

import {AsyncPipe} from '@angular/common';
import {Component, computed, effect, model, output, signal, viewChild} from '@angular/core';
import {Subject} from 'rxjs';

/* ─────────────────────────────── CHILD ─────────────────────────────── */

@Component({
  selector: 'app-model',
  template: `
    <input type="number" [value]="value()" (input)="onInput($event)" />
  `,
})
export class ModelComponent {
  /** Một dòng này = input "value" + output ẩn "valueChange" + WritableSignal<number>. */
  value = model(0);

  /**
   * Output ẩn KHÔNG tồn tại như property trên instance → không `.subscribe()` được.
   * Cần phía RxJS thì khai báo thêm output tường minh; `model()` và `output()` sống chung bình thường.
   */
  valueLogged = output<number>();

  onInput(event: Event) {
    const v = (event.target as HTMLInputElement).valueAsNumber;
    this.value.set(v); // signal chỉ thông báo khi giá trị đổi thật → valueChange cũng vậy
    this.valueLogged.emit(v); // cái này thì phải bắn tay
  }
}

/* ───────────── PARENT — ba cách bắt cùng một luồng dữ liệu ───────────── */

@Component({
  selector: 'app-demo',
  imports: [ModelComponent, AsyncPipe],
  template: `
    <!-- CÁCH 1 — event binding tường minh: parent GIỮ QUYỀN quyết định có nhận hay không -->
    <app-model [value]="guarded()" (valueChange)="guard($event)" />

    <!-- CÁCH 2 — sugar: chính là cách 1 nhưng Angular tự viết listener -->
    <app-model [(value)]="volume" />

    <!-- CÁCH 3 — không bind input/output gì cả, parent vẫn đọc được signal của con -->
    <app-model #live />

    <p>guarded = {{ guarded() }} · volume = {{ volume() }} · con #live = {{ live.value() }}</p>

    <!-- RxJS: output tường minh cầm được, output ẩn thì không -->
    <app-model (valueLogged)="log$.next($event)" />
    <p>valueLogged (output tự khai báo): {{ log$ | async }}</p>
  `,
})
export class CaptureVariantsDemo {
  volume = signal(0);
  guarded = signal(0);
  log$ = new Subject<number>();

  /** viewChild lấy instance từ template ref — không cần parent bind bất cứ thứ gì. */
  live = viewChild.required<ModelComponent>('live');

  /** Con ghi signal → computed của cha chạy lại. Cách "bắt" idiomatic nhất thời signal. */
  doubled = computed(() => this.live().value() * 2);

  /** Muốn từ chối giá trị con đưa lên? Chỉ làm được khi KHÔNG dùng `[(...)]`. */
  guard(fromChild: number) {
    if (fromChild <= 100) this.guarded.set(fromChild);
  }

  constructor() {
    effect(() => console.log('con #live đổi:', this.live().value(), '— x2 =', this.doubled()));
  }
}

/* ───────────────────────── SAI THƯỜNG GẶP ───────────────────────── */

// class Wrong {
//   child = viewChild.required(ModelComponent);
//   constructor() {
//     this.child().valueChange.subscribe(...)  // ❌ TS: Property 'valueChange' does not exist
//     this.child().value.subscribe(...)        // ❌ model là Signal, không phải Observable
//   }
// }

// Component TẠO ĐỘNG thì vẫn bắt được chiều ngược, bằng API bindings (v20):
//   createComponent(ModelComponent, {
//     bindings: [twoWayBinding('value', this.volume)], // ≡ input "value" + output "valueChange"
//   });
// Tên trong `outputBinding('...')` / `twoWayBinding('...')` phải là PUBLIC NAME của input
// (có `alias` thì dùng alias + "Change"), không phải tên field trong class.
