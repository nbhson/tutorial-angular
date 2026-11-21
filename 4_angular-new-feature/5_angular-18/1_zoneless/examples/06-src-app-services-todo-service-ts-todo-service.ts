@Injectable({ providedIn: 'root' })
export class TodoService {
  private _httpClient = inject(HttpClient);
  private _url = 'https://jsonplaceholder.typicode.com/todos/';

  getTodos() {
    return of<Array<Todo>>([
      { userId: 1, id: 1, title: "delectus aut autem", completed: false },
      // ... mock data
    ]).pipe(delay(1500));
  }
}
