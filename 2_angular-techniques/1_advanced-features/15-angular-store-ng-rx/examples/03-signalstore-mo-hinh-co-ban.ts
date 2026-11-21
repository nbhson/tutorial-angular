// Component — inject như service thường
@Component({
  template: `
    @for (f of store.visible(); track f.id) {
      <app-flight-card [flight]="f" />
    } @empty {
      <p>Không có chuyến bay nào.</p>
    }
  `,
})
export class FlightListComponent {
  store = inject(FlightsStore);
}
