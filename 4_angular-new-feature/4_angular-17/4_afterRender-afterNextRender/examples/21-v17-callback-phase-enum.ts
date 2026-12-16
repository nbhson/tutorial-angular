// v17 — Mỗi phase một afterRender riêng, chỉ định qua options.phase với ENUM AfterRenderPhase (bản sửa cho demo examples/03 vốn dùng chuỗi 'earlyRead' — sai) — README mục "Các phases trong after render hooks"
// (class wrapper + template + field element thêm để file đứng một mình — logic giữ nguyên từ README)

import { AfterRenderPhase, Component, ElementRef, afterRender, viewChild } from '@angular/core';

@Component({
  selector: 'app-phases-v17', // thêm để file đứng một mình
  template: `<div #box>Noi dung</div>` // thêm để file đứng một mình
})
export class PhasesV17Component {
  element = viewChild<ElementRef>('box'); // thêm để this.element() trong code README chạy được

  constructor() {
    // v17: mỗi phase là một afterRender riêng, độc lập với nhau
    afterRender(() => {
      console.log(this.element()?.nativeElement.offsetHeight); // đọc TRƯỚC khi ghi
    }, { phase: AfterRenderPhase.EarlyRead });

    afterRender(() => {
      const el = this.element()?.nativeElement;
      if (el) el.style.height = '100px';                        // ghi
    }, { phase: AfterRenderPhase.Write });

    afterRender(() => {
      console.log(this.element()?.nativeElement.getBoundingClientRect()); // đọc SAU khi ghi
    }, { phase: AfterRenderPhase.Read });
  }
}
