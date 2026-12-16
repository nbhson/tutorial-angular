import { Injectable, resource, signal } from '@angular/core';

interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({ providedIn: 'root' })
export class ResourceService {
  // Input signal — thay đổi sẽ trigger reload
  todoId = signal<string>('1');

  // Resource — tự động fetch khi todoId thay đổi
  todoDetails = resource({
    request: this.todoId,
    loader: async (params) => {
      const todoId = params.request;
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/todos/${todoId}`,
        { signal: params.abortSignal }
      );
      return await response.json() as Todo;
    }
  });

  // Convenience accessors
  isTodoLoading = this.todoDetails.isLoading;
  status = this.todoDetails.status; // 'idle' | 'loading' | 'reloading' | 'resolved' | 'error' | 'local'
  todo = this.todoDetails.value;
  error = this.todoDetails.error;

  // Update locally — Todo KHÔNG có field `name`, phải spread đúng field `title`
  updateTodo(title: string): void {
    this.todoDetails.update((todo) =>
      todo ? { ...todo, title } : undefined
    );
    // hoặc: this.todoDetails.set({ userId: 1, id: 1, title, completed: false });
    // kiểm tra: this.todoDetails.hasValue();
  }

  // Manual reload
  reloadTodo(): void {
    this.todoDetails.reload();
  }

  // Change input → triggers automatic reload
  onTodoChange(id: string): void {
    this.todoId.set(id);
  }
}
