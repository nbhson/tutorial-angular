@Component({
  selector: 'app-simple-signals',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<p>{{ signalBoolean() }}</p>`
})
export class SimpleSignalsComponent {
  signalBoolean = signal<boolean>(false);

  // ✅ Tự động update UI - không cần markForCheck!
  updateBoolean() {
    this.signalBoolean.update(previousValue => !previousValue);
  }
}
