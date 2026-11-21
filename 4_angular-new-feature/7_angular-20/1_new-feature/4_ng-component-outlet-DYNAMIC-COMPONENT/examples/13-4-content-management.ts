@Component({
  imports: [NgComponentOutlet],
  template: `
    @for (block of contentBlocks; track block.id) {
      <ng-container
        [ngComponentOutlet]="getBlockComponent(block.type)"
        [ngComponentOutletInputs]="block.data"
      />
    }
  `
})
export class CmsComponent {
  contentBlocks = [
    { id: 1, type: 'hero', data: { title: 'Welcome' } },
    { id: 2, type: 'text', data: { content: '...' } },
    { id: 3, type: 'gallery', data: { images: [...] } },
  ];

  getBlockComponent(type: string): Type<any> {
    const map = {
      'hero': HeroComponent,
      'text': TextComponent,
      'gallery': GalleryComponent
    };
    return map[type] || TextComponent;
  }
}
