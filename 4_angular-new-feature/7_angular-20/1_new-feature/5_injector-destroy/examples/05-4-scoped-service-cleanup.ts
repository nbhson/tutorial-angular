@Injectable()
export class ScopedCacheService implements OnDestroy {
  private cache = new Map<string, any>();

  set(key: string, value: any) {
    this.cache.set(key, value);
  }

  get(key: string) {
    return this.cache.get(key);
  }

  ngOnDestroy() {
    // Cleanup cache khi injector bị destroy
    console.log('Cache cleared:', this.cache.size, 'items');
    this.cache.clear();
  }
}

// Sử dụng
const injector = Injector.create({
  providers: [
    { provide: ScopedCacheService, deps: [] },
  ]
});

const cache = injector.get(ScopedCacheService);
cache.set('key1', 'value1');

// Cleanup tự động
injector.destroy(); // → "Cache cleared: 1 items"
