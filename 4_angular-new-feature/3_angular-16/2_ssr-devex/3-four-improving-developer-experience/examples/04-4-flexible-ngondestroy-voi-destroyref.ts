@Component({ ... })
export class AppComponent {
  private destroyRef = inject(DestroyRef);

  constructor() {
    // Đăng ký cleanup - chạy khi component/directive bị destroy
    this.destroyRef.onDestroy(() => {
      // Cleanup logic (unsubscribe, clear timer...)
    });
  }
}
