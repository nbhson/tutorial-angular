import { outputToObservable } from '@angular/core/rxjs-interop';
import { rxResource } from '@angular/core/rxjs-interop';

// 1. outputToObservable() — NEW v19: biến component `output()` thành Observable
export class ChildComponent {
  userSelected = output<string>();
}
export class ParentComponent {
  @ViewChild(ChildComponent) child!: ChildComponent;
  ngAfterViewInit() {
    outputToObservable(this.child.userSelected).subscribe((id) =>
      console.log('selected', id)
    );
  }
}

// 2. rxResource() — NEW v19 (experimental): resource chuyên cho Observable/stream
// thay vì loader Promise như resource()
users = rxResource({
  request: () => this.userId(),   // v19 key `request` (v20 rename `params`)
  loader: ({ request }) => this.http.get<User>(`/api/users/${request}`),
});
const list = this.users.value;       // Signal<User | undefined>
const loading = this.users.isLoading;
