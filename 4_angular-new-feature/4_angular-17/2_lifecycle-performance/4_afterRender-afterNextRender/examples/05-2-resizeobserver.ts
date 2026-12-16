constructor() {
  afterNextRender(() => {
    this._resizeObserver = new ResizeObserver(() => {
      console.log('WINDOW RESIZED!');
    });
    this._resizeObserver.observe(this.resize()!.nativeElement);
  });
}
