// app.routes.server.ts
import {
  RenderMode,
  ServerRoute,
  PrerenderFallback,
} from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Trang nội dung tĩnh → build một lần, deploy static
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'about', renderMode: RenderMode.Prerender },

  // Trang động theo tham số — render lúc request
  {
    path: 'post/:id',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.Client, // nếu prerender thất bại → CSR
    // Angular tự gọi hàm này để biết danh sách tham số cần prerender
    async getPrerenderParams() {
      const svc = inject(PostService);
      const ids = await svc.getIds();
      return ids.map((id) => ({ id }));
    },
  },

  // Trang cần request-time data → SSR
  { path: 'search', renderMode: RenderMode.Server },

  // Dashboard nội bộ → CSR thuần
  { path: '**', renderMode: RenderMode.Client },
];
