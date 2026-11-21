import { resource, signal } from '@angular/core';

@Component({
  selector: 'app-posts',
  template: `
    @if (posts.isLoading()) {
      <p>Đang tải posts...</p>
    } @else {
      @for (post of posts.value(); track post.id) {
        <article>{{ post.title }}</article>
      }
    }
  `
})
export class PostsComponent {
  authorId = signal(1);
  
  posts = resource({
    params: () => ({ authorId: this.authorId() }),
    loader: async ({ params }) => {
      const response = await fetch(`/api/posts?author=${params.authorId}`);
      return response.json();
    }
  });
}
