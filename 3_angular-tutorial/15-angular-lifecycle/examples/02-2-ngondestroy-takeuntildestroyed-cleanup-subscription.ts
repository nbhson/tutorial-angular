// poller.component.ts
import { Component, inject, OnDestroy, OnInit, DestroyRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval, switchMap } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-poller',
  template: `<p>Server time: {{ serverTime }}</p>`,
})
export class PollerComponent implements OnInit {
  private http = inject(HttpClient);
  private destroyRef = inject(DestroyRef);
  serverTime = '';

  ngOnInit() {
    // Poll moi 5 giay, tu dong dung khi component destroy
    interval(5000)
      .pipe(
        switchMap(() => this.http.get<{ time: string }>('/api/time')),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(res => this.serverTime = res.time);
  }
}
