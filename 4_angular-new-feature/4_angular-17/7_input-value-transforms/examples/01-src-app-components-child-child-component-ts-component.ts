import { booleanAttribute, Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.scss']
})
export class ChildComponent implements OnChanges {
  // Cũ syntax — sẽ lỗi khi dùng <app-child expanded/>
  // @Input() expanded = false;

  // New syntax — transform string → boolean tự động
  @Input({ transform: booleanAttribute }) expanded: boolean = false;

  ngOnChanges(changes: SimpleChanges): void {
    console.log(this.expanded);
  }
}
