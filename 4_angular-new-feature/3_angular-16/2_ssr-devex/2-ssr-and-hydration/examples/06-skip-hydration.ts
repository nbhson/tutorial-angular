@Component({
  template: `...`,
  host: { ngSkipHydration: 'true' }
})
export class TestComponent {
  // Direct DOM manipulation
  constructor(private el: ElementRef) {}

  updateDOM() {
    this.el.nativeElement.innerHTML = '<p>Updated</p>';
  }
}
