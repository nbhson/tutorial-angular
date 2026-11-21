@Component({
  template: `
    <p>{{ userComment }}</p>          <!-- TEXT: escape toàn bộ, an toàn -->
    <div [innerHTML]="userComment"></div>  <!-- HTML: sanitize, chỉ giữ tag an toàn -->
    <a [href]="userUrl">Link</a>      <!-- URL: chặn javascript:, giữ http(s)/mailto -->
    <div [style]="userStyle"></div>   <!-- CSS: loại expression()/url() nguy hiểm -->
  `,
})
export class CommentComponent {
  userComment = '<img src=x onerror="alert(1)">Xin chào';
  userUrl = 'javascript:alert(1)';
}
