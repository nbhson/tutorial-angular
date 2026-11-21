// resize-listener.component.ts
import { Component, inject, signal, DestroyRef } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-resize-listener',
  template: `<p>Window width: {{ width() }}px</p>`,
})
export class ResizeListenerComponent {
  width = signal(window.innerWidth);

  constructor() {
    const destroyRef = inject(DestroyRef);
    const handler = () => this.width.set(window.innerWidth);
    window.addEventListener('resize', handler);

    // DestroyRef.onDestroy = ngOnDestroy nhung khong can implement interface
    destroyRef.onDestroy(() => {
      window.removeEventListener('resize', handler);
    });
  }
}
