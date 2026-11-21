@Component({
  imports: [NgComponentOutlet],
  template: `
    @for (widget of widgets; track widget.id) {
      <ng-container
        [ngComponentOutlet]="widget.component"
        [ngComponentOutletInputs]="widget.inputs"
      />
    }
  `
})
export class DashboardComponent {
  widgets = [
    { id: 1, component: ChartComponent, inputs: { data: chartData } },
    { id: 2, component: TableComponent, inputs: { data: tableData } },
    { id: 3, component: MapComponent, inputs: { data: mapData } },
  ];
}
