// Nhờ Document Symbols, Ctrl+Shift+O trong file template hiện outline:
// DemoComponent > template > @if (isVisible) > @for (row of rows)
// Click để nhảy tới block tương ứng, breadcrumb điều hướng chính xác.
@Component({
  selector: 'app-diagnostics',
  template: `
    @if (isVisible()) {
      <p>Nội dung hiển thị</p>
    }
  `
})
export class DiagnosticsComponent {
  isVisible = signal(true);
}
