interface User {
  name?: string;   // optional key
  age?: number;
}

// Template — vẫn chạy, nhưng type của item.key/item.value
// không phản ánh đúng optional keys dưới strictTemplates
<div *ngFor="let item of user | keyvalue">
  {{ item.key }}: {{ item.value }}
</div>
