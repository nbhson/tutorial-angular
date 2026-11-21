// Component subscribes
this.http.post('/api/upload', data).subscribe(...)
// ↑ Subscription được tạo

// Component navigate → ngOnDestroy
// → takeUntilDestroyed() / manual unsubscribe
// → Subscription CLEANED UP ✅
