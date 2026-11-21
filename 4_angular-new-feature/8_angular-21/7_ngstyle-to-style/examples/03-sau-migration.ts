@Component({
  selector: 'app-dynamic',
  // imports: [NgStyle] — không cần nữa!
  template: `
    <div [style]="{ 'background-color': bgColor(), 'font-size': fontSize() + 'px' }">
      Dynamic styles
    </div>
  `,
})
export class DynamicComponent {
  bgColor = signal('#ff0000');
  fontSize = signal(16);
}
