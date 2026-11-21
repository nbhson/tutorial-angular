import { Component, inject } from '@angular/core';
import { ResourceService } from './service/resource.service';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [JsonPipe]
})
export class AppComponent {
  resource = inject(ResourceService);

  ngOnInit(): void {
    this.resource.onTodoChange('2');  // Trigger load todo #2
    this.resource.reloadTodo();       // Manual reload
  }
}
