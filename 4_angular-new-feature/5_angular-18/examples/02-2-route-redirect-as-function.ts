// app.routes.ts — Redirect function (official RedirectFunction signature)
import type { RedirectFunction } from '@angular/router';

{
  path: 'product',
  pathMatch: 'prefix',
  redirectTo: (({ queryParams }) => {
    const id = queryParams['id'];
    return id ? 'product-detail' : 'not-found'; // không '/' = relative, '/x' = absolute
  }) as RedirectFunction,
}
