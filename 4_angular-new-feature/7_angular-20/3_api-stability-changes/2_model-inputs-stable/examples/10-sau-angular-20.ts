// Child component - chỉ cần model()
@Component({
  selector: 'app-slider',
  template: `
    <input [value]="value()" (input)="onInput($event)" />
  `
})
export class SliderComponent {
  value = model<number>(0);

  onInput(event: Event) {
    const val = (event.target as HTMLInputElement).valueAsNumber;
    this.value.set(val);
  }

  constructor() {
    effect(() => {
      console.log('Value:', this.value());
    });
  }
}
