// dnd-demo.component.ts
import { Component, signal } from '@angular/core';
import { CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';

@Component({
  standalone: true,
  imports: [DragDropModule],
  template: `
    <div class="board">
      <div class="column" cdkDropList #todoList="cdkDropList"
           [cdkDropListData]="todo()" [cdkDropListConnectedTo]="[doneList]"
           (cdkDropListDropped)="drop($event)">
        <h3>To do</h3>
        @for (item of todo(); track item.id) {
          <div class="card" cdkDrag>{{ item.title }}</div>
        }
      </div>

      <div class="column" cdkDropList #doneList="cdkDropList"
           [cdkDropListData]="done()" [cdkDropListConnectedTo]="[todoList]"
           (cdkDropListDropped)="drop($event)">
        <h3>Done</h3>
        @for (item of done(); track item.id) {
          <div class="card" cdkDrag>{{ item.title }}</div>
        }
      </div>
    </div>
  `,
  styles: [`
    .board { display: flex; gap: 16px; }
    .column { width: 240px; min-height: 200px; background: #f5f5f5; padding: 8px; }
    .card { background: white; padding: 12px; margin: 8px 0; cursor: grab;
            border: 1px solid #ddd; border-radius: 4px; }
  `]
})
export class DndDemoComponent {
  todo = signal([
    { id: 1, title: 'Hoc Angular' },
    { id: 2, title: 'Viet bai tap' },
  ]);
  done = signal([
    { id: 3, title: 'Setup project' },
  ]);

  drop(event: CdkDragDrop<{ id: number; title: string }[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );
    }
  }
}
