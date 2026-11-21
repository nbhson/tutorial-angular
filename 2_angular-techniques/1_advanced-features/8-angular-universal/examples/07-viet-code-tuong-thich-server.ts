// ❌ LỖI khi SSR: window/document không tồn tại trên Node
@Component({...})
export class MyComponent {
  ngOnInit() {
    console.log(window.innerWidth);
  }
}

// ✅ sauNextRender — chạy chỉ ở client, sau khi render
export class MyComponent {
  private el = inject(ElementRef);

  constructor() {
    afterNextRender(() => {
      // an toàn để dùng window ở đây
      this.setupChart(this.el.nativeElement);
    });
  }
}

// ✅ DOCUMENT token — thay document trực tiếp
export class MyComponent {
  private document = inject(DOCUMENT);
  title = this.document.title;
}
