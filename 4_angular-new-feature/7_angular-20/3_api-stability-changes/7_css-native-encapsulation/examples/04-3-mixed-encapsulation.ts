// Component với encapsulation khác nhau
@Component({
  selector: 'app-parent',
  template: `
    <app-widget title="Scoped Widget">
      <p>This uses emulated encapsulation</p>
    </app-widget>

    <app-shadow-widget title="Shadow Widget">
      <p>This uses Shadow DOM encapsulation</p>
    </app-shadow-widget>
  `,
  encapsulation: ViewEncapsulation.Emulated
})
export class ParentComponent {}
