import { Service, injectAsync } from '@angular/core';

@Service()
export class AnalyticsService {
  // injectAsync trả về () => Promise<T> — nhớ GỌI rồi mới await
  private tracker = injectAsync(() => import('./analytics-tracker').then(m => m.Tracker));

  async trackEvent(event: string) {
    const t = await this.tracker();
    t.track(event);
  }
}
