import { TestBed, ComponentFixture } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';

describe('CounterComponent', () => {
  it('tăng giá trị khi click', async () => {
    await TestBed.configureTestingModule({
      imports: [CounterComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    const fixture = TestBed.createComponent(CounterComponent);
    await fixture.whenStable();

    const btn = fixture.nativeElement.querySelector('button');
    btn.click();
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('1');
  });
});
