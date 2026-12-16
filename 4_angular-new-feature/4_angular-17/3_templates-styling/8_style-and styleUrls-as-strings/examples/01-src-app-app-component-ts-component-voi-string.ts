import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styles: `
    h2 {
      color: red;
      font-size: 24px;
    }
  `,
  styleUrl: './app.component.scss',  // string thay vì array!
})
export class AppComponent {
}
