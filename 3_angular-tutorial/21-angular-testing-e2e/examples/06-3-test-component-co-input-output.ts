// greeter.component.spec.ts
import { TestBed } from '@angular/core/testing';
import { GreeterComponent } from './greeter.component';
import { expect, it, describe } from 'vitest';

describe('GreeterComponent', () => {
  it('emit su kien greeted khi click', () => {
    const fixture = TestBed.createComponent(GreeterComponent);
    const comp = fixture.componentInstance;
    TestBed.tick();

    let received = '';
    comp.greeted.subscribe((name: string) => received = name);

    // Test output qua subscribe
    const btn = fixture.nativeElement.querySelector('button');
    btn.click();
    TestBed.tick();

    expect(received).toBe('Huy');
  });
});
