// ✅ isolatedModules compatible — named export
export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

// ✅ isolatedModules compatible — default export with named class
export default class AppComponent {
  // ...
}
