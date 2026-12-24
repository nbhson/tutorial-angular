// "TRƯỚC model()" — kiểu decorator, vẫn chạy tốt trên v20, chỉ là phải tự nối dây.
// (Tên file ghi "truoc-angular-20" vì folder nằm trong bộ v20; thực tế mọi thứ ở đây
//  đã đúng từ trước v19 — xem README mục "Đính chính mốc stable".)

import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-slider',
  template: `<input type="range" [value]="value" (input)="onInput($event)" />`,
})
export class SliderComponent {
  @Input() value = 0; //                       chiều parent → child
  @Output() valueChange = new EventEmitter<number>(); // chiều child → parent: PHẢI tự khai báo

  onInput(event: Event) {
    const val = (event.target as HTMLInputElement).valueAsNumber;
    this.value = val; // tự gán vào input: về nguyên tắc là "phá hợp đồng read-only"
    this.valueChange.emit(val); // và PHẢI tự nhớ emit — quên một dòng là parent đứng yên
  }
}

// Parent: <app-slider [value]="volume" (valueChange)="volume = $event" />
//
// Ba chi phí của kiểu này:
//   1) Hai property cho một luồng dữ liệu (value + valueChange), tên phải khớp tay.
//   2) Không reactive: @Input không phải signal → muốn phản ứng phải viết ngOnChanges.
//   3) Quên emit là bug im lặng: compile không lỗi, test không đỏ, chỉ UI sai.
