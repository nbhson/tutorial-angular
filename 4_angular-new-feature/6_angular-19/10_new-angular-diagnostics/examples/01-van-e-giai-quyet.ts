// ❌ Problem — imports array chứa component không dùng
@Component({
  selector: 'app-root',
  imports: [HeaderComponent, SidebarComponent, FooterComponent],
  // FooterComponent KHÔNG BAO GIỜ được dùng trong template!
})
export class AppComponent {}
