@Component({
  selector: 'app-interval',
  template: `
    <div class="interval">
      <div>Simple property set asynchronously</div>
      <div>Tick: {{ tick }}</div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class IntervalComponent implements OnChanges {
  @Input({ required: true }) tick = 0;

  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes);
  }
}
