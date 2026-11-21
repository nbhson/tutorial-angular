import { Component, signal, effect } from '@angular/core';

@Component({
  selector: 'app-logger',
  template: `
    <input [value]="name()" (input)="onNameChange($event)">
    <p>Hello, {{ name() }}!</p>
  `
})
export class LoggerComponent {
  name = signal('');

  constructor() {
    // Effect tự chạy khi signal thay đổi
    // Thay thế ngOnInit + ngOnChanges
    effect(() => {
      console.log('Name changed:', this.name());
    });
  }

  onNameChange(event: Event) {
    this.name.set((event.target as HTMLInputElement).value);
  }
}
