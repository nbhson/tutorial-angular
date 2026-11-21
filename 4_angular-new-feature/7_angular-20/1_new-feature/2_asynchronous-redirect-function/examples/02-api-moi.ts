// v20: sync (đã có từ trước) + async (mới #60863)
type RedirectFn = () =>
  | string | UrlTree
  | Promise<string | UrlTree>       // ← mới v20
  | Observable<string | UrlTree>;   // ← mới v20
