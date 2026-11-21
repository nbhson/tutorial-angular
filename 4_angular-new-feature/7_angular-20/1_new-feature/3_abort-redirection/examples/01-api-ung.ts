const router = inject(Router);
// v20.0:
const nav = router.getCurrentNavigation();
nav?.abort(); // ✅ có thật (#60380). KHÔNG có nav.aborted

// Từ 20.2+: getCurrentNavigation deprecated → dùng signal:
const current = router.currentNavigation(); // Signal<Navigation | null>
current?.abort();
