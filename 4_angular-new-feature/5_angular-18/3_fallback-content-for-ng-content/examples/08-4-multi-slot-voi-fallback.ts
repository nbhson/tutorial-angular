@Component({
  template: `
    <header>
      <ng-content select="[logo]">🏢 Company Logo</ng-content>
      <ng-content select="[nav]">Home | About</ng-content>
    </header>
    <main>
      <ng-content>No articles found</ng-content>
    </main>
    <footer>
      <ng-content select="[copyright]">© 2024 Default Copyright</ng-content>
    </footer>
  `
})
export class LayoutComponent { }
