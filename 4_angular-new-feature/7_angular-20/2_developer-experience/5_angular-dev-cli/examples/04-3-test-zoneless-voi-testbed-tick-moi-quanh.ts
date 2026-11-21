// Trong zoneless tests, dùng TestBed.tick() để flush effects/render:
import { TestBed } from '@angular/core/testing';

it('updates zoneless', async () => {
  const fixture = TestBed.createComponent(CounterComponent);
  fixture.componentRef.setInput('count', 1);
  TestBed.tick(); // flush thay vì fixture.detectChanges()/auto-detect
  expect(fixture.nativeElement.textContent).toContain('1');
});
