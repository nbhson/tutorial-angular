@Component({
  selector: 'app-http-request',
  template: `
    @for (todo of todos; track todo.id) {
      <div>
        <p>ID: {{ todo.id }}</p>
        <p>User ID: {{ todo.userId }}</p>
        <p>Title: {{ todo.title }}</p>
        <p>Completed: {{ todo.completed }}</p>
      </div>
    } @empty {
      <div>There are no todos.</div>
    }
    <button (click)="getTodos()">Get Todo</button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class HttpRequestComponent implements OnChanges {
  @Input({ required: true }) todos: Array<Todo> = [];
  @Output() getTodoEvent = new EventEmitter<null>();

  getTodos() {
    this.getTodoEvent.emit();
  }
}
