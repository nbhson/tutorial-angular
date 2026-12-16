import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-post-detail',
  template: `
    <h2>Bài viết {{ postId() }} của User {{ userId() }}</h2>
  `
})
export class PostDetailComponent {
  private route = inject(ActivatedRoute);
  
  // Cả hai params đều có sẵn mà không cần cấu hình thêm
  postId = toSignal(this.route.paramMap.pipe(
    map(params => params.get('postId'))
  ));
  
  userId = toSignal(this.route.paramMap.pipe(
    map(params => params.get('userId'))
  ));
}
