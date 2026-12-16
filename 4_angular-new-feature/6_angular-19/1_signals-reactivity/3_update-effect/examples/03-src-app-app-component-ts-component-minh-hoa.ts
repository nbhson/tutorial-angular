import { Component, effect, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
})
export class AppComponent {
  title = '3_update-effect';
  query = signal('');
  results = signal<string[]>([]);

  constructor() {
    // Demo thật: ghi signal trong effect — v19 không cần allowSignalWrites
    effect(() => {
      const q = this.query().trim().toLowerCase();
      // ✅ Ghi signal khác trong effect — hợp lệ từ v19
      this.results.set(
        ['apple', 'banana', 'orange'].filter((f) => f.includes(q))
      );
    });
  }

  onInput(value: string): void {
    this.query.set(value);
  }
}
