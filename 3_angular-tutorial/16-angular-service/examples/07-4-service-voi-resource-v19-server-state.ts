// posts.service.ts
import { Injectable, inject, resource, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class PostsService {
  private http = inject(HttpClient);
  private page = signal(1);

  // resource: server state co san status + reload
  posts = resource({
    request: () => ({ page: this.page() }),
    loader: ({ request }) =>
      this.http.get<Post[]>(`/api/posts?page=${request.page}`),
  });

  nextPage() { this.page.update(p => p + 1); }
}
