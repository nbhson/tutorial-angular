import { DragDropModule, CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';

@Component({
  imports: [DragDropModule],
  template: `
    <div cdkDropList (cdkDropListDropped)="drop($event)">
      @for (t of tasks(); track t.id) {
        <div cdkDrag>{{ t.title }}</div>
      }
    </div>
  `,
})
export class Board {
  tasks = signal([{ id: 1, title: 'A' }, { id: 2, title: 'B' }]);
  drop(e: CdkDragDrop<{id:number;title:string}[]>) {
    const arr = [...this.tasks()];
    moveItemInArray(arr, e.previousIndex, e.currentIndex);
    this.tasks.set(arr);
  }
}
