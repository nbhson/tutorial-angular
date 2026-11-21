@Component({
  selector: 'app-article',
  template: `
    <div id="article-content">
      <h1>{{ article.title }}</h1>
      <p>{{ article.content }}</p>
    </div>

    <button (click)="scrollToTop()">Scroll to Top</button>
    <button (click)="scrollToContent()">Scroll to Content</button>
  `
})
export class ArticleComponent {
  private viewportScroller = inject(ViewportScroller);

  scrollToTop() {
    this.viewportScroller.scrollToPosition([0, 0], { behavior: 'smooth' }); // ← ScrollOptions mới #61002
  }

  scrollToContent() {
    this.viewportScroller.scrollToAnchor('article-content', { behavior: 'smooth' });
  }

  scrollToPosition(x: number, y: number) {
    this.viewportScroller.scrollToPosition([x, y]);
  }
}
