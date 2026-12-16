import { afterRender, afterRenderEffect, Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent {
  counter = signal(0);
  number = 0;

  constructor() {
    // ✅ Only runs when counter() changes, after render
    afterRenderEffect(() => {
      console.log('after render effect', this.counter());
    });

    // ❌ Runs every render, even if counter unchanged
    afterRender(() => {
      console.log('after render', this.counter());
    });
  }

  updateSignal() {
    this.counter.update(value => value + 1);
    console.log('update view', this.counter());
  }

  updateNumber() {
    this.number++;
    console.log('update number', this.number);
  }
}
