@Component({ ... })
export class SmartComponent {
  // inject với optional dependency
  private analytics = inject(AnalyticsService, { optional: true });

  trackEvent(event: string) {
    if (this.analytics) {
      this.analytics.track(event);
    }
  }
}
