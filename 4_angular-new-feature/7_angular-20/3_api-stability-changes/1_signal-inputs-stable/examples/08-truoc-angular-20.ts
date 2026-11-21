@Component({
  selector: 'app-user',
  template: `<p>{{ name }}</p>`
})
export class UserComponent implements OnInit, OnChanges {
  @Input() name: string = '';
  @Input() age: number = 0;

  ngOnInit() {
    console.log('Name:', this.name);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['name']) {
      console.log('Name changed to:', this.name);
    }
  }
}
