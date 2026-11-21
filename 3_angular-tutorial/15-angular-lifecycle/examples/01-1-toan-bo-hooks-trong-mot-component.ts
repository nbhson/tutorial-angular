// lifecycle-demo.component.ts
import {
  Component, Input, OnInit, OnChanges, DoCheck,
  AfterContentInit, AfterContentChecked,
  AfterViewInit, AfterViewChecked, OnDestroy,
} from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-lifecycle-demo',
  template: `<p>Name: {{ name }}</p>`,
})
export class LifecycleDemoComponent
  implements OnChanges, OnInit, DoCheck, AfterContentInit,
             AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {

  @Input() name = '';

  constructor() {
    console.log('1. constructor - chua co input binding');
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log('2. ngOnChanges - input thay doi', changes);
  }

  ngOnInit() {
    console.log('3. ngOnInit - input da san sang, fetch data o day');
  }

  ngDoCheck() {
    // Chay rat nhieu lan — dung for custom check, tranh logic nang
  }

  ngAfterContentInit() {
    console.log('5. ngAfterContentInit - projected content da render');
  }

  ngAfterContentChecked() { /* moi chu ky */ }

  ngAfterViewInit() {
    console.log('7. ngAfterViewInit - view da render, co the truy cap DOM');
  }

  ngAfterViewChecked() { /* moi chu ky */ }

  ngOnDestroy() {
    console.log('9. ngOnDestroy - cleanup subscription, timer, listener');
  }
}
