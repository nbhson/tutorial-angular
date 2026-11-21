import { Component, ElementRef, viewChild } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-focus',
  template: `<input #nameInput />`,
})
export class FocusComponent implements AfterViewInit {
  nameInput = viewChild.required<ElementRef<HTMLInputElement>>('nameInput');

  // Old style: @ViewChild + ngAfterViewInit
  // New style: viewChild signal — co the dung o bat ky noi nao, ca trong effect
  ngAfterViewInit() {
    this.nameInput().nativeElement.focus();
  }
}
