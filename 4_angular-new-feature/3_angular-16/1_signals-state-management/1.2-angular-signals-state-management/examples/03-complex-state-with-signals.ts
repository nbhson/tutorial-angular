interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({ providedIn: 'root' })
export class TodoService {
  private todosSignal = signal<Todo[]>([]);
  private filterSignal = signal<'all' | 'active' | 'completed'>('all');

  // Public read-only signals
  readonly todos = this.todosSignal.asReadonly();
  readonly filter = this.filterSignal.asReadonly();

  // Computed - filtered todos
  readonly filteredTodos = computed(() => {
    switch (this.filterSignal()) {
      case 'active':
        return this.todosSignal().filter(t => !t.completed);
      case 'completed':
        return this.todosSignal().filter(t => t.completed);
      default:
        return this.todosSignal();
    }
  });

  // Computed - stats
  readonly totalCount = computed(() => this.todosSignal().length);
  readonly activeCount = computed(() => this.todosSignal().filter(t => !t.completed).length);
  readonly completedCount = computed(() => this.todosSignal().filter(t => t.completed).length);

  addTodo(title: string) {
    this.todosSignal.update(todos => [
      ...todos,
      { id: Date.now(), title, completed: false }
    ]);
  }

  toggleTodo(id: number) {
    this.todosSignal.update(todos =>
      todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    );
  }

  setFilter(filter: 'all' | 'active' | 'completed') {
    this.filterSignal.set(filter);
  }
}
