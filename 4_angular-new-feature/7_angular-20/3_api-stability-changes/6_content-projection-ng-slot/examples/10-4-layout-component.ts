@Component({
  selector: 'app-layout',
  template: `
    <header>
      <ng-slot name="header">
        <nav>Default Navigation</nav>
      </ng-slot>
    </header>
    <main>
      <ng-slot>Main content</ng-slot>
    </main>
    <footer>
      <ng-slot name="footer">
        <p>© 2024 Default Footer</p>
      </ng-slot>
    </footer>
  `
})
export class LayoutComponent {}
