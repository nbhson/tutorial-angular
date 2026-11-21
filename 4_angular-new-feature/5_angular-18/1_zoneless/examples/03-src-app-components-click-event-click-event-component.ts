@Component({
  selector: 'app-click-event',
  template: `
    <div class="events">
      Number: {{ number }}
      <div>
        <button id="myButton">Increase number (Vanilla JS)</button>
        <button (click)="increaseNumber()">Increase number (Event Binding)</button>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class ClickEventComponent implements AfterViewInit, OnDestroy {
  number = 0;
  private _button: HTMLElement | null = null;
  private _cdr = inject(ChangeDetectorRef);

  ngAfterViewInit(): void {
    this.initEventListener();
  }

  increaseNumber() {
    this.number += 1;
  }

  private initEventListener() {
    this._button = document.getElementById('myButton');
    this._button?.addEventListener('click', () => {
      this.increaseNumber();
      // this._cdr.detectChanges(); // ← Vanilla JS cần gọi thủ công
    });
  }
}
