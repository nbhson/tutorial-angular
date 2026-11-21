import { signalStore, withEntities, withMethods, patchState } from '@ngrx/signals';
import {
  addEntity, removeEntity, setAllEntities, updateEntity, withEntities,
} from '@ngrx/signals/entities';

export const TasksStore = signalStore(
  withEntities<Task>(),                 // thêm ids, entityMap, entities
  withMethods((store) => ({
    loaded(tasks: Task[]) { patchState(store, setAllEntities(tasks)); },
    add(task: Task)         { patchState(store, addEntity(task)); },
    remove(id: string)      { patchState(store, removeEntity(id)); },
    toggle(id: string) {
      patchState(store, updateEntity({ id, changes: (t) => ({ done: !t.done }) }));
    },
  })),
);

// Đọc ra
store.entities();          // computed — array chuẩn hoá
store.entityMap();         // Record<id, Task>
