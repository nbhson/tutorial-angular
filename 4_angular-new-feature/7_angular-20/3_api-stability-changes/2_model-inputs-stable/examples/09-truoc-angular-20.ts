// Child component - cần cả input và output
@Component({
  selector: 'app-slider',
  template: `
    <input [value]="value" (input)="onInput($event)" />
  `
})
export class SliderComponent implements OnInit {
  @Input() value = 0;
  @Output() valueChange = new EventEmitter<number>();

  onInput(event: Event) {
    const val = (event.target as HTMLInputElement).valueAsNumber;
    this.value = val;
    this.valueChange.emit(val);
  }

  ngOnInit() {
    console.log('Value:', this.value);
  }
}
