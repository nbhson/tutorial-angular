// Chỉnh sửa code và thấy kết quả ngay
@Component({
  template: `
    <h1>{{ title }}</h1>
    <p>{{ message }}</p>
  `
})
export class PlaygroundComponent {
  title = 'Hello Angular 20!';
  message = 'Edit this code to see changes';
}
