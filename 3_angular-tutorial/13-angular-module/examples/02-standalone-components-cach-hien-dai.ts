// app.component.ts — standalone (v17+)
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true, // tu v19 khong can viet nua — la mac dinh
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class AppComponent {}
