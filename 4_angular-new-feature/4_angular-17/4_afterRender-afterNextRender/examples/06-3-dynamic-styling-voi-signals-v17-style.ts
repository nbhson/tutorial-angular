const ref = afterRender(() => {
  // React to signal changes và update DOM
  const el = this.elementRef()?.nativeElement;
  if (el) el.style.width = this.width() + 'px';
}, { phase: 'write' });
// Cleanup: ref.destroy();
