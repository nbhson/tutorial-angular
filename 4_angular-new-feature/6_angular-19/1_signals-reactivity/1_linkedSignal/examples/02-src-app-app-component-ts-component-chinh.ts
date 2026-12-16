import { Component, linkedSignal, signal } from '@angular/core';

interface Color {
  id: number;
  name: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
})
export class AppComponent {
  // Source signal — danh sách màu sắc
  readonly colorOptions = signal<Color[]>([
    { id: 1, name: 'Red' },
    { id: 2, name: 'Green' },
    { id: 3, name: 'Blue' },
  ]);

  // linkedSignal — ID màu yêu thích
  favoriteColorId = linkedSignal<Color[], number | null>({
    source: this.colorOptions, // source signal cung cấp dữ liệu cho linkedSignal - cái này change thì linkedSignal tự động recompute
    computation: (source, previous) => {
      // previous ở đây là source gốc, khi linkedSignal được recompute, previous giữ giá trị cũ của linkedSignal
      if (previous && previous.value !== null) {
        return source.some(color => color.id === previous.value)
          ? previous.value
          : null;
      }
      return null;
    },
    equal: (a, b) => a === b, // optional — custom equality
  });

  // Dạng shorthand — không cần source tách riêng:
  // greeting = linkedSignal(() => `Hello ${this.colorOptions().length} colors`);

  // Set thủ công — WritableSignal
  onFavoriteColorChange(colorId: number): void {
    this.favoriteColorId.set(colorId);
  }

  // Thay đổi source → linkedSignal tự động recompute
  changeColorOptions(): void {
    this.colorOptions.set([
      { id: 1, name: 'Red' },
      { id: 4, name: 'Yellow' },
      { id: 5, name: 'Orange' },
    ]);
  }
}
