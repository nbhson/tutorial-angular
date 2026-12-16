@Component({
  selector: 'app-simple-signals',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<p>{{ signalBoolean }}</p>`
})
export class SimpleSignalsComponent {
  signalBoolean = true;

  // ❌ UI không render đúng sau 500ms!
  updateBoolean() {
    setTimeout(() => {
      this.signalBoolean = !this.signalBoolean;
    }, 500);
  }

  // ✅ Phải dùng markForCheck thủ công
  constructor(private cdr: ChangeDetectorRef) {}

  updateBooleanFixed() {
    setTimeout(() => {
      this.signalBoolean = !this.signalBoolean;
      this.cdr.markForCheck();  // Manual!
    }, 500);
  }
}
