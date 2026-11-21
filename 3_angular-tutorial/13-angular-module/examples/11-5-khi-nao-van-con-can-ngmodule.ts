@Component({
  standalone: true,
  imports: [LegacyButtonModule], // import NgModule vao standalone component
  template: `<legacy-button>Click</legacy-button>`,
})
export class MyComponent {}
