// counter.component.spec.ts (Vitest + TestBed)
import { TestBed } from '@angular/core/testing';
import { CounterComponent } from './counter.component';
import { expect, it, describe } from 'vitest';

describe('CounterComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CounterComponent],
    }).compileComponents();
  });

  it('tao component thanh cong', () => {
    const fixture = TestBed.createComponent(CounterComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('hien thi count ban dau la 0', () => {
    const fixture = TestBed.createComponent(CounterComponent);
    TestBed.tick(); // zoneless (v20+): dung TestBed.tick() thay fixture.detectChanges()
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('p')?.textContent).toContain('Count: 0');
  });

  it('tang count khi click nut', () => {
    const fixture = TestBed.createComponent(CounterComponent);
    const comp = fixture.componentInstance;
    const el = fixture.nativeElement as HTMLElement;

    comp.increment();
    TestBed.tick();

    expect(comp.count()).toBe(1);
    expect(comp.double()).toBe(2);
    expect(el.querySelector('p')?.textContent).toContain('Count: 1');
  });
});
